"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { InlinePart, ServiceImage } from "@/types/service.types";
import { RichText } from "@/components/atoms/RichText";
import { Icon, WHATSAPP_ICON } from "@/components/atoms/Icon";
import styles from "./CinemaHero.module.css";

interface CinemaHeroProps {
  kicker: string;
  title: InlinePart[];
  text: string;
  ctaLabel: string;
  ctaHref: string;
  moreHref: string;
  moreLabel: string;
  scenes: { label: string; image: ServiceImage }[];
}

/** Organismo: pantalla gigante que se enciende, cambia de escena y se endereza al bajar. Solo estado de UI. */
export const CinemaHero = ({ kicker, title, text, ctaLabel, ctaHref, moreHref, moreLabel, scenes }: CinemaHeroProps) => {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % scenes.length), 4200);
    return () => clearInterval(timer);
  }, [auto, scenes.length]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55)));
      stage.current?.style.setProperty("--p", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <span className={styles.kicker}>{kicker}</span>
        <h1 className={styles.title}><RichText parts={title} /></h1>
        <p className={styles.text}>{text}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={ctaHref} target="_blank" rel="noopener noreferrer">
            <Icon name={WHATSAPP_ICON} /> {ctaLabel}
          </a>
          <a className={styles.ghost} href={moreHref}>{moreLabel}</a>
        </div>
      </div>

      <div className={styles.stage} ref={stage}>
        <div className={styles.screenWrap}>
          <div className={styles.glow} aria-hidden="true">
            {scenes.map((s, i) => (
              <Image key={s.label} className={i === active ? styles.on : undefined} src={s.image.src} alt="" width={s.image.width} height={s.image.height} />
            ))}
          </div>
          <div className={styles.screen}>
            {scenes.map((s, i) => (
              <Image key={s.label} className={i === active ? styles.on : undefined} src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} priority={i === 0} />
            ))}
            <span className={styles.pixels} aria-hidden="true" />
          </div>
          <span className={styles.floor} aria-hidden="true" />
        </div>
        <div className={styles.chips} role="group" aria-label="Ver la pantalla en otro espacio">
          {scenes.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={i === active} className={styles.chip} onClick={() => { setAuto(false); setActive(i); }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
