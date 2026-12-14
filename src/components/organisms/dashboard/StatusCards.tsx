import Link from "next/link";
import { ArrowRight, CircleAlert, CircleCheck } from "lucide-react";
import type { DashboardData } from "@/types/dashboard.types";
import styles from "./StatusCards.module.css";

type StatusCardsProps = Pick<DashboardData, "pending" | "catalog" | "blog">;

const n = (v: number) => v.toLocaleString("es-MX");

/** Lo que requiere atención hoy; cada tarjeta lleva a donde se resuelve. */
export const StatusCards = ({ pending, catalog, blog }: StatusCardsProps) => {
  const missing = catalog.active - catalog.withPhoto;
  // 100 % solo cuando de verdad no falta ninguno.
  const percent = missing === 0 ? 100 : Math.min(99, Math.round((catalog.withPhoto / catalog.active) * 100));
  const late = pending.count > 0 && pending.oldestDays >= 2;
  return (
    <div className={styles.grid}>
      <Link href="/admin/quotes" className={`${styles.card} ${late ? styles.alert : ""}`}>
        <span className={styles.label}>
          {pending.count > 0 ? <CircleAlert size={17} aria-hidden /> : <CircleCheck size={17} aria-hidden />}
          Cotizaciones por atender
        </span>
        <span className={styles.value}>{n(pending.count)}</span>
        <span className={styles.text}>
          {pending.count === 0 ? "Todo al día." : pending.oldestDays === 0 ? "Llegaron hoy." : `La más antigua espera hace ${n(pending.oldestDays)} ${pending.oldestDays === 1 ? "día" : "días"}.`}
        </span>
        <span className={styles.cta}>{pending.count > 0 ? "Atender ahora" : "Ver cotizaciones"} <ArrowRight size={15} aria-hidden /></span>
      </Link>

      <Link href="/admin/products?foto=sin&estado=visibles" className={styles.card}>
        <span className={styles.label}>Productos con foto</span>
        <span className={styles.value}>{percent} %</span>
        <span className={styles.meter} aria-hidden><span style={{ width: `${percent}%` }} /></span>
        <span className={styles.text}>{missing === 0 ? "Todo el catálogo tiene foto." : `Faltan ${n(missing)} de ${n(catalog.active)} productos activos.`}</span>
        <span className={styles.cta}>{missing === 0 ? "Ver productos" : "Ver los que faltan"} <ArrowRight size={15} aria-hidden /></span>
      </Link>

      <Link href="/admin/blog" className={styles.card}>
        <span className={styles.label}>Artículos publicados</span>
        <span className={styles.value}>{n(blog.published)}</span>
        <span className={styles.text}>
          {blog.drafts === 0 ? "Sin borradores pendientes." : `${n(blog.drafts)} ${blog.drafts === 1 ? "borrador" : "borradores"} sin publicar.`}
          {blog.scheduled > 0 && ` ${n(blog.scheduled)} ${blog.scheduled === 1 ? "programado" : "programados"}.`}
        </span>
        <span className={styles.cta}>{blog.drafts > 0 ? "Revisar borradores" : "Ir al blog"} <ArrowRight size={15} aria-hidden /></span>
      </Link>
    </div>
  );
};
