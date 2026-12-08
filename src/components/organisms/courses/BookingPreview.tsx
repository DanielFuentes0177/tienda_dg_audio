import React from "react";
import { MonthCalendar } from "@/components/molecules/MonthCalendar";
import type { BookingContent } from "@/types/courses.types";
import styles from "./BookingPreview.module.css";

interface BookingPreviewProps {
  data: BookingContent;
  ctaHref: string;
}

/** Organismo dumb: pasos para agendar y calendario con la fecha tentativa (aún sin reservación en línea). */
export const BookingPreview = ({ data, ctaHref }: BookingPreviewProps) => (
  <section className={`section section-dark ${styles.booking}`} id="agenda">
    <div className={`container ${styles.layout}`}>
      <div>
        <span className={styles.eyebrow}>{data.eyebrow}</span>
        <h2 className={styles.title}>{data.title}</h2>
        <p className={styles.lead}>{data.text}</p>
        <ol className={styles.steps}>
          {data.steps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.number}>{i + 1}</span>
              <div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepText}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.panel}>
        <MonthCalendar data={data.calendar} />
        <a className={`btn btn-primary btn-large ${styles.cta}`} href={ctaHref} target="_blank" rel="noopener noreferrer">{data.ctaLabel}</a>
      </div>
    </div>
  </section>
);
