/**
 * Cálculos puros del dashboard (sin BD ni React): periodos, comparaciones y agrupaciones.
 * Los días se manejan como texto AAAA-MM-DD en hora de Ciudad de México.
 */
import type { ActivityBucket, DetailCount, HourGrid, MetricSeries, RangeKey } from "@/types/dashboard.types";

const TZ = "America/Mexico_City";
const DAY_MS = 86_400_000;

export const RANGES: Record<RangeKey, { short: string; label: string; previous: string }> = {
  "7d": { short: "7 días", label: "los últimos 7 días", previous: "los 7 días previos" },
  "30d": { short: "30 días", label: "los últimos 30 días", previous: "los 30 días previos" },
  "13s": { short: "13 semanas", label: "las últimas 13 semanas", previous: "las 13 semanas previas" },
  "12m": { short: "12 meses", label: "los últimos 12 meses", previous: "los 12 meses previos" },
};

export const parseRange = (value: unknown): RangeKey =>
  typeof value === "string" && Object.hasOwn(RANGES, value) ? (value as RangeKey) : "30d";

/* ---------- Fechas ---------- */

const partsFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
});

export const mxParts = (d: Date): { day: string; hour: number } => {
  const p = Object.fromEntries(partsFmt.formatToParts(d).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) };
};

const toUtc = (day: string) => new Date(`${day}T00:00:00Z`);
const toKey = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (day: string, n: number) => toKey(new Date(toUtc(day).getTime() + n * DAY_MS));
export const daysBetween = (from: string, to: string) => Math.round((toUtc(to).getTime() - toUtc(from).getTime()) / DAY_MS);

const monthStart = (day: string, offset: number) => {
  const d = toUtc(day);
  return toKey(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + offset, 1)));
};

/** 0 = lunes … 6 = domingo */
const weekday = (day: string) => (toUtc(day).getUTCDay() + 6) % 7;

const fmt = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", ...options });
  return (day: string) => f.format(toUtc(day));
};
export const shortDay = fmt({ day: "numeric", month: "short" });
const longDay = fmt({ weekday: "long", day: "numeric", month: "long" });
const shortMonth = fmt({ month: "short" });
const longMonth = fmt({ month: "long", year: "numeric" });

const exactFmt = new Intl.DateTimeFormat("es-MX", {
  timeZone: TZ, weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit",
});
export const exactTime = (d: Date) => exactFmt.format(d);

export const timeAgo = (d: Date, now: Date): string => {
  const min = Math.max(0, Math.floor((now.getTime() - d.getTime()) / 60_000));
  if (min < 1) return "ahora";
  if (min < 60) return `hace ${min} min`;
  if (min < 24 * 60) return `hace ${Math.floor(min / 60)} h`;
  const days = daysBetween(mxParts(d).day, mxParts(now).day);
  if (days <= 1) return "ayer";
  return `hace ${days} días`;
};

/* ---------- Periodos ---------- */

export interface Span {
  start: string;
  end: string; // inclusivo
}

/** Periodo actual y el inmediato anterior, con el mismo número de columnas. */
export const buildSpans = (range: RangeKey, today: string): { current: Span[]; previous: Span[] } => {
  if (range === "12m") {
    const month = (offset: number): Span => ({ start: monthStart(today, offset), end: addDays(monthStart(today, offset + 1), -1) });
    const current = Array.from({ length: 12 }, (_, i) => month(i - 11));
    const previous = Array.from({ length: 12 }, (_, i) => month(i - 23));
    // El mes en curso va a medias: se compara contra los mismos días del año pasado.
    const last = previous[11];
    const sameDay = addDays(last.start, Number(today.slice(8)) - 1);
    previous[11] = { start: last.start, end: sameDay < last.end ? sameDay : last.end };
    current[11] = { start: current[11].start, end: today };
    return { current, previous };
  }
  const [count, size] = range === "7d" ? [7, 1] : range === "30d" ? [30, 1] : [13, 7];
  const make = (end: string): Span[] =>
    Array.from({ length: count }, (_, i) => {
      const spanEnd = addDays(end, -(count - 1 - i) * size);
      return { start: addDays(spanEnd, 1 - size), end: spanEnd };
    });
  return { current: make(today), previous: make(addDays(today, -count * size)) };
};

const spanLabels = (range: RangeKey, s: Span): { axisLabel: string; title: string } => {
  if (range === "12m") return { axisLabel: shortMonth(s.start), title: longMonth(s.start) };
  if (range === "13s") return { axisLabel: shortDay(s.start), title: `${shortDay(s.start)} al ${shortDay(s.end)}` };
  return { axisLabel: shortDay(s.start), title: longDay(s.start) };
};

/* ---------- Agrupaciones ---------- */

export const countBy = (labels: string[]): DetailCount[] => {
  const m = new Map<string, number>();
  for (const l of labels) m.set(l, (m.get(l) ?? 0) + 1);
  return [...m].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
};

export interface MetricEvent {
  at: Date;
  day: string;
  hour: number;
  label: string;
}

export const inSpans = (day: string, spans: Span[]) => day >= spans[0].start && day <= spans[spans.length - 1].end;

const paceOf = (total: number, days: number): string => {
  if (total === 0 || days <= 0) return "Sin actividad";
  const perDay = total / days;
  if (perDay >= 1) return `${perDay.toLocaleString("es-MX", { maximumFractionDigits: 1 })} al día`;
  const every = Math.round(days / total);
  return every <= 1 ? "Casi 1 al día" : `1 cada ${every} días`;
};

/** `first` y `last` son el primer y último registro de toda la historia, no solo del periodo. */
export const buildSeries = (
  events: MetricEvent[], range: RangeKey, today: string, first: Date | null, last: Date | null,
): MetricSeries => {
  const { current, previous } = buildSpans(range, today);
  const firstDay = first ? mxParts(first).day : null;
  const comparable = firstDay !== null && firstDay <= previous[0].start;
  const group = (spans: Span[]) => {
    const out: MetricEvent[][] = spans.map(() => []);
    for (const e of events) {
      const i = spans.findIndex((s) => e.day >= s.start && e.day <= s.end);
      if (i >= 0) out[i].push(e);
    }
    return out;
  };
  const now = group(current);
  const before = group(previous);

  const buckets: ActivityBucket[] = current.map((s, i) => ({
    key: s.start,
    ...spanLabels(range, s),
    count: now[i].length,
    prev: comparable ? before[i].length : null,
    prevTitle: spanLabels(range, previous[i]).title,
    details: countBy(now[i].map((e) => e.label)),
    measured: firstDay !== null && s.end >= firstDay,
  }));

  const total = now.reduce((a, g) => a + g.length, 0);
  const best = buckets.reduce<ActivityBucket | null>((a, b) => (b.count > (a?.count ?? 0) ? b : a), null);
  const start = firstDay && firstDay > current[0].start ? firstDay : current[0].start;
  return {
    total,
    prevTotal: comparable ? before.reduce((a, g) => a + g.length, 0) : null,
    buckets,
    best: best ? { title: best.title, count: best.count } : null,
    pace: paceOf(total, daysBetween(start, today) + 1),
    firstLabel: firstDay ? shortDay(firstDay) : null,
    lastLabel: last ? shortDay(mxParts(last).day) : null,
  };
};

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const BLOCK_HOURS = 3;
const BLOCKS = Array.from({ length: 24 / BLOCK_HOURS }, (_, i) => `${i * BLOCK_HOURS}–${(i + 1) * BLOCK_HOURS} h`);

export const buildHours = (events: MetricEvent[]): HourGrid => {
  const raw: string[][][] = DAYS.map(() => BLOCKS.map(() => []));
  for (const e of events) raw[weekday(e.day)][Math.floor(e.hour / BLOCK_HOURS)].push(e.label);
  const cells = raw.map((row) => row.map((labels) => ({ count: labels.length, details: countBy(labels) })));
  let best: HourGrid["best"] = null;
  cells.forEach((row, d) => row.forEach((c, b) => {
    if (c.count > (best?.count ?? 0)) best = { day: DAYS[d], block: BLOCKS[b], count: c.count };
  }));
  return { days: DAYS, blocks: BLOCKS, cells, max: (best as HourGrid["best"])?.count ?? 0, best };
};
