"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import styles from "./SolutionsCarousel.module.css";

/** Carrusel horizontal con scroll-snap y flechas. Estado solo de UI (posición de scroll). */
export const SolutionsCarousel = ({ children }: { children: React.ReactNode }) => {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + 32 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.track} ref={track} onScroll={update} tabIndex={0} aria-label="Soluciones, desliza para ver más">
        {children}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => move(-1)} disabled={atStart} aria-label="Ver solución anterior">
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" className={styles.arrow} onClick={() => move(1)} disabled={atEnd} aria-label="Ver solución siguiente">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};
