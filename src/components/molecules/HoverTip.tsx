import type { DetailCount } from "@/types/dashboard.types";
import styles from "./HoverTip.module.css";

export interface HoverTipContent {
  title: string;
  value: string;
  /** Pares dato–valor (comparación, porcentaje, último clic…). */
  facts?: { label: string; value: string }[];
  detailsTitle?: string;
  details?: DetailCount[];
  note?: string;
}

const MAX_DETAILS = 4;

/** Contenido de los tooltips del dashboard; la posición la decide quien lo usa. */
export const HoverTip = ({ title, value, facts = [], detailsTitle, details = [], note }: HoverTipContent) => {
  const rest = details.slice(MAX_DETAILS).reduce((a, d) => a + d.count, 0);
  return (
    <div className={styles.tip}>
      <div className={styles.title}>{title}</div>
      <div className={styles.value}>{value}</div>
      {facts.length > 0 && (
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={styles.row}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      )}
      {details.length > 0 && (
        <div className={styles.details}>
          {detailsTitle && <div className={styles.detailsTitle}>{detailsTitle}</div>}
          {details.slice(0, MAX_DETAILS).map((d) => (
            <div key={d.label} className={styles.row}><span>{d.label}</span><strong>{d.count}</strong></div>
          ))}
          {rest > 0 && <div className={styles.row}><span>Otros</span><strong>{rest}</strong></div>}
        </div>
      )}
      {note && <div className={styles.note}>{note}</div>}
    </div>
  );
};
