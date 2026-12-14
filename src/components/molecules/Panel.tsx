import type { ReactNode } from "react";
import styles from "./Panel.module.css";

interface PanelProps {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

/** Tarjeta con encabezado para las secciones del dashboard. */
export const Panel = ({ title, subtitle, action, children }: PanelProps) => (
  <section className={styles.panel}>
    <header className={styles.head}>
      <div>
        <h2 className={styles.title}>{title}</h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {action}
    </header>
    {children}
  </section>
);
