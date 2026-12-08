import React from "react";
import styles from "./ComingSoonBanner.module.css";

const REPEAT = 4;

/** Molécula dumb: cinta animada para soluciones que aún no se lanzan. El texto se lee una sola vez; las copias son decorativas. */
export const ComingSoonBanner = ({ text }: { text: string }) => (
  <div className={styles.banner} role="note" aria-label={text}>
    <div className={styles.track} aria-hidden="true">
      {/* dos mitades iguales para que el bucle no tenga salto */}
      {[0, 1].map((half) => (
        <div key={half} className={styles.half}>
          {Array.from({ length: REPEAT }, (_, i) => (
            <span key={i} className={styles.item}>{text}</span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
