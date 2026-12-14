"use client";

import { useHoverTip } from "@/hooks/useHoverTip";
import type { HourGrid } from "@/types/dashboard.types";
import styles from "./HourHeatmap.module.css";

const LEVELS = 4;
const levelOf = (count: number, max: number) => (count === 0 ? 0 : Math.ceil((count / max) * LEVELS));

/** Días de la semana por bloques de 3 horas (hora de Ciudad de México). */
export const HourHeatmap = ({ grid }: { grid: HourGrid }) => {
  const { bind, tip } = useHoverTip();
  return (
    <>
      <table className={styles.table}>
        <thead>
          <tr><td />{grid.blocks.map((b) => <th key={b} scope="col" aria-label={b}>{b.split("–")[0]} h</th>)}</tr>
        </thead>
        <tbody>
          {grid.days.map((day, d) => (
            <tr key={day}>
              <th scope="row" aria-label={day}>{day.slice(0, 3)}</th>
              {grid.cells[d].map((cell, b) => (
                <td key={grid.blocks[b]}>
                  <div
                    className={styles.cell}
                    data-level={levelOf(cell.count, grid.max)}
                    tabIndex={cell.count > 0 ? 0 : undefined}
                    {...bind({
                      title: `${day}, ${grid.blocks[b]}`,
                      value: cell.count === 0 ? "Sin clics" : `${cell.count} ${cell.count === 1 ? "clic" : "clics"}`,
                      detailsTitle: "Desde estas páginas",
                      details: cell.details,
                    })}
                  >
                    {cell.count > 0 ? cell.count : ""}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {tip}
    </>
  );
};
