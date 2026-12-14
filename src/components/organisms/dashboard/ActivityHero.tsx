"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BarChart3, Table2 } from "lucide-react";
import { DeltaText } from "@/components/molecules/DeltaText";
import { HoverTip } from "@/components/molecules/HoverTip";
import type { ActivityBucket, MetricSeries } from "@/types/dashboard.types";
import styles from "./ActivityHero.module.css";

interface ActivityHeroProps {
  whatsapp: MetricSeries;
  quotes: MetricSeries;
  rangeLabel: string;
  previousLabel: string;
  /** Dato destacado de los clics: la mejor página o, si ya se filtró una, su mejor botón. */
  top: { label: string; value: string | null };
  /** Hay un filtro de página o botón: las cotizaciones no se pueden filtrar así. */
  filtered: boolean;
}

const METRICS = {
  whatsapp: { tab: "Clics a WhatsApp", one: "clic a WhatsApp", many: "clics a WhatsApp", detailsTitle: "Desde estas páginas" },
  quotes: { tab: "Cotizaciones", one: "cotización", many: "cotizaciones", detailsTitle: "De estos clientes" },
} as const;
type Metric = keyof typeof METRICS;

const plural = (n: number, m: Metric) => `${n.toLocaleString("es-MX")} ${n === 1 ? METRICS[m].one : METRICS[m].many}`;

const BucketTip = ({ bucket, metric }: { bucket: ActivityBucket; metric: Metric }) =>
  bucket.measured ? (
    <HoverTip
      title={bucket.title}
      value={plural(bucket.count, metric)}
      facts={bucket.prev === null ? [] : [{ label: bucket.prevTitle, value: String(bucket.prev) }]}
      detailsTitle={METRICS[metric].detailsTitle}
      details={bucket.details}
    />
  ) : (
    <HoverTip title={bucket.title} value="Sin datos" note="Es anterior al primer registro." />
  );

/** Bloque principal: total del periodo, comparación y gráfica por día, semana o mes. */
export const ActivityHero = ({ whatsapp, quotes, rangeLabel, previousLabel, top, filtered }: ActivityHeroProps) => {
  const [metric, setMetric] = useState<Metric>("whatsapp");
  const [asTable, setAsTable] = useState(false);
  const data = metric === "whatsapp" ? whatsapp : quotes;
  const { buckets } = data;
  const compared = data.prevTotal !== null;
  const unmeasured = buckets.filter((b) => !b.measured);
  const label = METRICS[metric];
  // Marcas fijas contadas desde hoy hacia atrás, para que las fechas nunca se encimen.
  const tickEvery = buckets.length > 13 ? 5 : buckets.length === 13 ? 3 : 1;
  const ticks = buckets.filter((_, i) => (buckets.length - 1 - i) % tickEvery === 0).map((b) => b.key);
  const highest = Math.max(...buckets.map((b) => Math.max(b.count, b.prev ?? 0)));
  const axisLabels = new Map(buckets.map((b) => [b.key, b.axisLabel]));

  const facts = [
    { label: "Ritmo", value: data.pace },
    { label: "Mejor momento", value: data.best ? `${data.best.title}, con ${data.best.count}` : "Aún sin datos" },
    ...(metric === "whatsapp" ? [{ label: top.label, value: top.value ?? "Aún sin datos" }] : []),
  ];

  return (
    <section className={styles.hero} aria-label="Actividad del periodo">
      <div className={styles.top}>
        <div className={styles.tabs} role="group" aria-label="Qué medir">
          {(Object.keys(METRICS) as Metric[]).map((m) => (
            <button key={m} type="button" className={styles.tab} aria-pressed={m === metric} onClick={() => setMetric(m)}>{METRICS[m].tab}</button>
          ))}
        </div>
        <button type="button" className={styles.toggle} onClick={() => setAsTable(!asTable)}>
          {asTable ? <BarChart3 size={16} aria-hidden /> : <Table2 size={16} aria-hidden />}
          {asTable ? "Ver gráfica" : "Ver tabla"}
        </button>
      </div>

      <div className={styles.body}>
        <div>
          <div className={styles.figure}>{data.total.toLocaleString("es-MX")}</div>
          <p className={styles.figureLabel}>{data.total === 1 ? label.one : label.many} en {rangeLabel}</p>
          <DeltaText
            current={data.total}
            previous={data.prevTotal}
            previousLabel={previousLabel}
            noHistory={data.firstLabel ? `Aún no hay con qué comparar: el primer registro es del ${data.firstLabel}.` : "Todavía no hay registros."}
          />
          <dl className={styles.facts}>
            {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          {filtered && metric === "quotes" && <p className={styles.note}>Las cotizaciones no guardan la página de origen, así que aquí se ven todas.</p>}
        </div>

        {asTable ? (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th scope="col">Periodo</th><th scope="col">{label.tab}</th>{compared && <th scope="col">Periodo anterior</th>}</tr></thead>
              <tbody>
                {[...buckets].reverse().map((b) => (
                  <tr key={b.key}><th scope="row">{b.title}</th><td>{b.measured ? b.count : "Sin datos"}</td>{compared && <td>{b.prev}</td>}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.chartCol}>
            {compared && (
              <div className={styles.legend}>
                <span><i className={styles.keyNow} />Este periodo</span>
                <span><i className={styles.keyPrev} />Periodo anterior</span>
              </div>
            )}
            <div className={styles.chart}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={buckets} margin={{ top: 12, right: 18, left: 0, bottom: 0 }} barGap={2} barCategoryGap="18%">
                  <CartesianGrid vertical={false} stroke="var(--chart-grid-on-dark)" />
                  <XAxis dataKey="key" ticks={ticks} interval={0} tickFormatter={(k: string) => axisLabels.get(k) ?? k} axisLine={{ stroke: "var(--chart-muted-on-dark)" }} tickLine={false} tick={{ fill: "var(--text-muted-on-dark)", fontSize: 12 }} tickMargin={10} />
                  <YAxis allowDecimals={false} width={30} axisLine={false} tickLine={false} tick={{ fill: "var(--text-muted-on-dark)", fontSize: 12 }} domain={[0, highest < 3 ? 3 : "auto"]} />
                  {unmeasured.length > 0 && (
                    <ReferenceArea
                      x1={unmeasured[0].key} x2={unmeasured[unmeasured.length - 1].key} fill="var(--text-inverse)" fillOpacity={0.035}
                      label={unmeasured.length * 4 > buckets.length ? { value: "Antes del primer registro", fill: "var(--text-muted-on-dark)", fontSize: 12, position: "center" } : undefined}
                    />
                  )}
                  <Tooltip
                    cursor={{ fill: "var(--text-inverse)", fillOpacity: 0.07 }}
                    wrapperStyle={{ zIndex: 30, outline: "none" }}
                    allowEscapeViewBox={{ x: false, y: true }}
                    content={({ active, payload }) => {
                      const bucket = payload?.[0]?.payload as ActivityBucket | undefined;
                      return active && bucket ? <BucketTip bucket={bucket} metric={metric} /> : null;
                    }}
                  />
                  {compared && <Bar dataKey="prev" name="Periodo anterior" fill="var(--chart-muted-on-dark)" radius={[4, 4, 0, 0]} maxBarSize={24} animationDuration={350} />}
                  <Bar dataKey="count" name="Este periodo" fill="var(--chart-gold-on-dark)" radius={[4, 4, 0, 0]} maxBarSize={24} animationDuration={350} activeBar={{ fill: "var(--color-accent)" }} />
                </BarChart>
              </ResponsiveContainer>
              {data.total === 0 && (
                <div className={styles.empty}>
                  <strong>Sin {label.many} en este periodo</strong>
                  {data.lastLabel && !(filtered && metric === "whatsapp") && <span>Lo último llegó el {data.lastLabel}. Amplía el periodo para verlo.</span>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
