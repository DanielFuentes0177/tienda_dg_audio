"use client";

import Link from "next/link";
import { useHoverTip } from "@/hooks/useHoverTip";
import type { RankItem } from "@/types/dashboard.types";
import styles from "./RankingList.module.css";

interface RankingListProps {
  items: RankItem[];
  detailsTitle: string;
  previousLabel: string;
}

const percent = (v: number) => `${Math.round(v * 100)} %`;

/** Barras ordenadas; clic en una fila filtra todo el dashboard por ese valor. */
export const RankingList = ({ items, detailsTitle, previousLabel }: RankingListProps) => {
  const { bind, tip } = useHoverTip();
  if (items.length === 0) return <p className={styles.empty}>Sin clics en este periodo.</p>;
  const max = items[0].count;
  const anySelected = items.some((i) => i.selected);
  return (
    <>
      <ul className={styles.list}>
        {items.map((i) => (
          <li key={i.value}>
            <Link
              href={i.href} scroll={false} prefetch={false}
              className={`${styles.row} ${anySelected && !i.selected ? styles.dim : ""}`}
              aria-current={i.selected ? "true" : undefined}
              {...bind({
                title: i.section ? `${i.section}: ${i.label}` : i.label,
                value: `${i.count} ${i.count === 1 ? "clic" : "clics"}`,
                facts: [
                  { label: "Del total", value: percent(i.share) },
                  ...(i.prev !== null ? [{ label: `En ${previousLabel}`, value: String(i.prev) }] : []),
                  { label: "Último clic", value: i.lastLabel },
                ],
                detailsTitle,
                details: i.details,
                note: i.selected ? "Clic para quitar el filtro" : "Clic para ver solo esto",
              })}
            >
              <span className={styles.name}>{i.label}{i.section && <small>{i.section}</small>}</span>
              <span className={styles.count}>{i.count}</span>
              <span className={styles.track}><span style={{ width: `${(i.count / max) * 100}%` }} /></span>
            </Link>
          </li>
        ))}
      </ul>
      {tip}
    </>
  );
};
