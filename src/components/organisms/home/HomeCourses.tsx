import React from "react";
import { AppLink } from "@/components/atoms/AppLink";
import { RichText } from "@/components/atoms/RichText";
import { CourseCard } from "@/components/molecules/CourseCard";
import type { CoursesBlock } from "@/types/courses.types";
import styles from "./HomeCourses.module.css";

interface HomeCoursesProps {
  data: CoursesBlock;
  /** Botón hacia la página de cursos (se omite en la propia página). */
  more?: { label: string; href: string };
}

/** Organismo dumb: cuadrícula de cursos. Lo usan la home y /cursos. */
export const HomeCourses = ({ data, more }: HomeCoursesProps) => (
  <section className={`section section-light ${styles.courses}`} id="cursos">
    <div className="container">
      <div className="section-header reveal fade-up">
        <span className={`eyebrow ${styles.eyebrow}`}>{data.eyebrow}</span>
        <h2 className="section-title"><RichText parts={data.title} /></h2>
        <p className="section-subtitle">{data.subtitle}</p>
      </div>
      <ul className={styles.grid}>
        {data.items.map((c) => (
          <li key={c.title} className="reveal fade-up">
            <CourseCard course={c} />
          </li>
        ))}
      </ul>
      {more && (
        <div className={styles.footer}>
          <AppLink className="btn btn-primary btn-large" href={more.href}>{more.label}</AppLink>
        </div>
      )}
    </div>
  </section>
);
