"use client";

import { useHoverTip } from "@/hooks/useHoverTip";
import type { CategoryPhotos } from "@/types/dashboard.types";
import styles from "./CatalogPhotos.module.css";

const n = (v: number) => v.toLocaleString("es-MX");

/** Productos activos por categoría, separados en con foto y sin foto. */
export const CatalogPhotos = ({ categories }: { categories: CategoryPhotos[] }) => {
  const { bind, tip } = useHoverTip();
  const max = Math.max(1, ...categories.map((c) => c.total));
  return (
    <>
      <div className={styles.legend}>
        <span><i className={styles.with} />Con foto</span>
        <span><i className={styles.without} />Sin foto</span>
      </div>
      <ul className={styles.list}>
        {categories.map((c) => (
          <li
            key={c.name} className={styles.row} tabIndex={0}
            {...bind({
              title: c.name,
              value: `${n(c.total)} productos`,
              facts: [
                { label: "Con foto", value: `${n(c.withPhoto)} (${Math.round((c.withPhoto / c.total) * 100)} %)` },
                { label: "Sin foto", value: n(c.total - c.withPhoto) },
              ],
            })}
          >
            <span className={styles.name}>{c.name}</span>
            <span className={styles.plot}>
              <span className={styles.bar} style={{ width: `${(c.total / max) * 100}%` }}>
                {c.withPhoto > 0 && <span className={styles.with} style={{ flexGrow: c.withPhoto }} />}
                {c.total > c.withPhoto && <span className={styles.without} style={{ flexGrow: c.total - c.withPhoto }} />}
              </span>
            </span>
            <span className={styles.count}>{n(c.total)}</span>
          </li>
        ))}
      </ul>
      {tip}
    </>
  );
};
