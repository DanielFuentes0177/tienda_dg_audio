import React from "react";
import Image from "next/image";
import { Icon, WHATSAPP_ICON } from "@/components/atoms/Icon";
import { whatsappUrl } from "@/lib/whatsapp";
import type { Course } from "@/types/courses.types";
import styles from "./CourseCard.module.css";

/** Molécula dumb: tarjeta de curso con foto de fondo. */
export const CourseCard = ({ course }: { course: Course }) => (
  <article className={styles.card}>
    <Image className={styles.photo} src={course.image.src} alt={course.image.alt} width={course.image.width} height={course.image.height} />
    {course.badge && <span className={styles.badge}>{course.badge}</span>}
    <div className={styles.body}>
      <span className={styles.icon}><Icon name={course.icon} /></span>
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.text}>{course.text}</p>
      <ul className={styles.topics}>
        {course.topics.map((t) => (
          <li key={t} className={styles.topic}>{t}</li>
        ))}
      </ul>
      <a className={styles.cta} href={whatsappUrl(course.ctaMessage)} target="_blank" rel="noopener noreferrer">
        <Icon name={WHATSAPP_ICON} /> {course.ctaLabel}
      </a>
    </div>
  </article>
);
