"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServicePageContent } from "@/types/service.types";
import styles from "./SolutionsStage.module.css";

/** Organismo: la pantalla fija cambia de imagen según la solución que se está leyendo. */
export const SolutionsStage = ({ data }: { data: NonNullable<ServicePageContent["landings"]> }) => {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    rows.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.section} id="soluciones-visualizacion">
      <header className={styles.header}>
        <span className={styles.eyebrow}>{data.eyebrow}</span>
        <h2 className={styles.heading}>{data.title}</h2>
        <p className={styles.sub}>{data.subtitle}</p>
      </header>
      <div className={styles.layout}>
        <div className={styles.sticky} aria-hidden="true">
          <div className={styles.screen}>
            {data.items.map((item, i) => (
              <Image key={item.href} className={i === active ? styles.on : undefined} src={item.image.src} alt="" width={item.image.width} height={item.image.height} />
            ))}
            <span className={styles.big}>{String(active + 1).padStart(2, "0")}</span>
          </div>
        </div>
        <ol className={styles.list}>
          {data.items.map((item, i) => (
            <li key={item.href} ref={(el) => { rows.current[i] = el; }} data-index={i} className={`${styles.row} ${i === active ? styles.current : ""}`}>
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <Image className={styles.inline} src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} />
              <p className={styles.desc}>{item.desc}</p>
              <ul className={styles.tags}>
                {item.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <Link href={item.href} className={styles.link}>Explorar {item.title} →</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
