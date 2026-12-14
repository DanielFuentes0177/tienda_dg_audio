import type { ReactNode } from "react";
import styles from "./EventList.module.css";

interface EventListProps {
  items: { id: string; title: string; detail: string; ago: string; exact: string; tag?: ReactNode }[];
  empty: string;
}

/** Lista cronológica: últimos clics o cotizaciones recientes. */
export const EventList = ({ items, empty }: EventListProps) =>
  items.length === 0 ? (
    <p className={styles.empty}>{empty}</p>
  ) : (
    <ol className={styles.list}>
      {items.map((i) => (
        <li key={i.id} className={styles.item}>
          <div className={styles.main}>
            <div className={styles.title}>{i.title}</div>
            <div className={styles.detail} title={i.detail}>{i.detail}</div>
          </div>
          <div className={styles.side}>
            <div title={i.exact}>{i.ago}</div>
            {i.tag}
          </div>
        </li>
      ))}
    </ol>
  );
