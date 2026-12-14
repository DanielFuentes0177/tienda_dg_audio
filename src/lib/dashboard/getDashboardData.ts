import prisma from "@/lib/prisma";
import { getProductIdForRoute } from "@/lib/seo/productSeoPilot4";
import type { DashboardData, RangeKey, RankItem } from "@/types/dashboard.types";
import { pageLabel, sourceLabel } from "./labels";
import { RANGES, buildHours, buildSeries, buildSpans, countBy, daysBetween, exactTime, inSpans, mxParts, timeAgo, type MetricEvent } from "./metrics";

export interface DashboardParams {
  range: RangeKey;
  path: string | null;
  source: string | null;
}

const hrefFor = ({ range, path, source }: DashboardParams) => {
  const q = new URLSearchParams();
  if (range !== "30d") q.set("rango", range);
  if (path) q.set("pagina", path);
  if (source) q.set("boton", source);
  const s = q.toString();
  return s ? `/admin?${s}` : "/admin";
};

/** Títulos reales de las fichas de producto y artículos que aparecen en las rutas. */
async function contentNames(paths: string[]): Promise<Map<string, string>> {
  const last = (p: string) => p.split("/").pop() ?? "";
  const products = paths.filter((p) => p.startsWith("/tienda/producto/"));
  const posts = paths.filter((p) => p.startsWith("/blog/"));
  const [productRows, postRows] = await Promise.all([
    products.length ? prisma.product.findMany({ where: { id: { in: products.map((p) => getProductIdForRoute(last(p))) } }, select: { id: true, name: true } }) : [],
    posts.length ? prisma.post.findMany({ where: { slug: { in: posts.map(last) } }, select: { slug: true, title: true } }) : [],
  ]);
  const byId = new Map(productRows.map((p) => [p.id, p.name]));
  const bySlug = new Map(postRows.map((p) => [p.slug, p.title]));
  const names = new Map<string, string>();
  for (const p of products) { const n = byId.get(getProductIdForRoute(last(p))); if (n) names.set(p, n); }
  for (const p of posts) { const n = bySlug.get(last(p)); if (n) names.set(p, n); }
  return names;
}

const hasPhoto = { AND: [{ imageUrl: { not: null } }, { imageUrl: { not: "" } }] };

export async function getDashboardData(params: DashboardParams): Promise<DashboardData> {
  const now = new Date();
  const today = mxParts(now).day;
  const { current, previous } = buildSpans(params.range, today);
  // Medianoche en México cae después de medianoche UTC, así que esto nunca deja fuera registros.
  const since = new Date(`${previous[0].start}T00:00:00Z`);

  const [clicks, clickSpan, recentClicks, quotes, quoteSpan, pending, recentQuotes, categories, categoriesWithPhoto, published, scheduled, drafts] = await Promise.all([
    prisma.whatsappClick.findMany({ where: { createdAt: { gte: since } }, select: { path: true, source: true, createdAt: true }, orderBy: { createdAt: "desc" } }),
    prisma.whatsappClick.aggregate({ _min: { createdAt: true }, _max: { createdAt: true } }),
    prisma.whatsappClick.findMany({
      where: { ...(params.path ? { path: params.path } : {}), ...(params.source ? { source: params.source } : {}) },
      orderBy: { createdAt: "desc" }, take: 7,
    }),
    prisma.quote.findMany({ where: { createdAt: { gte: since } }, select: { createdAt: true, customerName: true } }),
    prisma.quote.aggregate({ _min: { createdAt: true }, _max: { createdAt: true } }),
    prisma.quote.aggregate({ where: { status: "PENDING" }, _count: { _all: true }, _min: { createdAt: true } }),
    prisma.quote.findMany({
      orderBy: [{ status: "desc" }, { createdAt: "desc" }], take: 5, // PENDING antes que ATTENDED
      select: { id: true, customerName: true, status: true, createdAt: true, items: { select: { product: { select: { name: true } } } } },
    }),
    prisma.product.groupBy({ by: ["category"], where: { isActive: true }, _count: { _all: true } }),
    prisma.product.groupBy({ by: ["category"], where: { isActive: true, ...hasPhoto }, _count: { _all: true } }),
    prisma.post.count({ where: { published: true, OR: [{ publishAt: null }, { publishAt: { lte: now } }] } }),
    prisma.post.count({ where: { published: true, publishAt: { gt: now } } }),
    prisma.post.count({ where: { published: false } }),
  ]);

  const names = await contentNames([...new Set([...clicks, ...recentClicks].map((c) => c.path).concat(params.path ?? []))]);
  const page = (path: string) => pageLabel(path, names);

  const rows = clicks.map((c) => ({ ...c, ...mxParts(c.createdAt), at: c.createdAt }));
  type Row = (typeof rows)[number];
  const matchesPath = (r: Row) => !params.path || r.path === params.path;
  const matchesSource = (r: Row) => !params.source || r.source === params.source;
  const asEvent = (r: Row): MetricEvent => ({ at: r.at, day: r.day, hour: r.hour, label: page(r.path).label });
  const filtered = rows.filter((r) => matchesPath(r) && matchesSource(r));

  const firstClick = clickSpan._min.createdAt;
  const comparable = firstClick !== null && mxParts(firstClick).day <= previous[0].start;

  // Cada lista ignora su propio filtro para poder cambiar de opción sin limpiar antes.
  const rank = (source: Row[], key: "path" | "source"): RankItem[] => {
    const groups = new Map<string, { now: Row[]; before: number }>();
    for (const r of source) {
      const g = groups.get(r[key]) ?? { now: [], before: 0 };
      if (inSpans(r.day, current)) g.now.push(r);
      else if (inSpans(r.day, previous)) g.before += 1;
      groups.set(r[key], g);
    }
    const list = [...groups].filter(([, g]) => g.now.length > 0).sort((a, b) => b[1].now.length - a[1].now.length);
    const total = list.reduce((a, [, g]) => a + g.now.length, 0);
    return list.slice(0, 8).map(([value, g]) => {
      const selected = (key === "path" ? params.path : params.source) === value;
      return {
        value,
        ...(key === "path" ? page(value) : { label: sourceLabel(value), section: "" }),
        count: g.now.length,
        share: g.now.length / total,
        prev: comparable ? g.before : null,
        details: countBy(g.now.map((r) => (key === "path" ? sourceLabel(r.source) : page(r.path).label))),
        lastLabel: timeAgo(g.now[0].at, now),
        href: hrefFor({ ...params, [key]: selected ? null : value }),
        selected,
      };
    });
  };

  const photoBy = new Map(categoriesWithPhoto.map((c) => [c.category, c._count._all]));
  const allCategories = categories
    .map((c) => ({ name: c.category || "Sin categoría", total: c._count._all, withPhoto: photoBy.get(c.category) ?? 0 }))
    .sort((a, b) => b.total - a.total);
  const tail = allCategories.slice(8);
  const sum = (list: typeof allCategories, k: "total" | "withPhoto") => list.reduce((a, c) => a + c[k], 0);

  const oldest = pending._min.createdAt;
  return {
    rangeLabel: RANGES[params.range].label,
    previousLabel: RANGES[params.range].previous,
    updatedLabel: exactTime(now),
    ranges: (Object.keys(RANGES) as RangeKey[]).map((r) => ({ label: RANGES[r].short, href: hrefFor({ ...params, range: r }), selected: r === params.range })),
    activeFilters: [
      ...(params.path ? [{ kind: "Página", label: page(params.path).label, clearHref: hrefFor({ ...params, path: null }) }] : []),
      ...(params.source ? [{ kind: "Botón", label: sourceLabel(params.source), clearHref: hrefFor({ ...params, source: null }) }] : []),
    ],
    whatsapp: buildSeries(filtered.map(asEvent), params.range, today, firstClick, clickSpan._max.createdAt),
    quotes: buildSeries(
      quotes.map((q) => ({ at: q.createdAt, ...mxParts(q.createdAt), label: q.customerName })),
      params.range, today, quoteSpan._min.createdAt, quoteSpan._max.createdAt,
    ),
    pages: rank(rows.filter(matchesSource), "path"),
    sources: rank(rows.filter(matchesPath), "source"),
    hours: buildHours(filtered.filter((r) => inSpans(r.day, current)).map(asEvent)),
    feed: recentClicks.map((c) => ({ id: c.id, title: page(c.path).label, detail: sourceLabel(c.source), ago: timeAgo(c.createdAt, now), exact: exactTime(c.createdAt) })),
    pending: { count: pending._count._all, oldestDays: oldest ? daysBetween(mxParts(oldest).day, today) : 0 },
    recentQuotes: recentQuotes.map((q) => ({
      id: q.id,
      customer: q.customerName,
      products: q.items.length ? q.items[0].product.name + (q.items.length > 1 ? ` y ${q.items.length - 1} más` : "") : "Sin productos",
      pending: q.status === "PENDING",
      ago: timeAgo(q.createdAt, now),
      exact: exactTime(q.createdAt),
    })),
    catalog: {
      active: sum(allCategories, "total"),
      withPhoto: sum(allCategories, "withPhoto"),
      categories: tail.length ? [...allCategories.slice(0, 8), { name: `Otras ${tail.length} categorías`, total: sum(tail, "total"), withPhoto: sum(tail, "withPhoto") }] : allCategories,
    },
    blog: { published, scheduled, drafts },
  };
}
