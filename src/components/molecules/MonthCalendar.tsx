import React from "react";
import type { CalendarContent } from "@/types/courses.types";
import styles from "./MonthCalendar.module.css";

/** Molécula dumb: un mes con un rango de días resaltado (solo informativo, no reserva). */
export const MonthCalendar = ({ data }: { data: CalendarContent }) => {
  const { year, month, from, to } = data;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  // columnas vacías antes del día 1 (semana que inicia en lunes)
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  return (
    <div className={styles.calendar}>
      <p className={styles.month}>{data.monthLabel}</p>
      <div className={styles.grid} aria-hidden="true">
        {data.weekdays.map((d) => (
          <span key={d} className={styles.weekday}>{d}</span>
        ))}
        {Array.from({ length: offset }, (_, i) => <span key={`vacio-${i}`} />)}
        {Array.from({ length: days }, (_, i) => i + 1).map((day) => (
          <span
            key={day}
            className={[styles.day, day >= from && day <= to ? styles.marked : "", day === from ? styles.first : "", day === to ? styles.last : ""].join(" ")}
          >
            {day}
          </span>
        ))}
      </div>
      <p className={styles.legend}><span className={styles.dot} aria-hidden="true" /> {data.legend}</p>
      <p className={styles.summary}>{data.summary}</p>
      <p className={styles.note}>{data.note}</p>
    </div>
  );
};
