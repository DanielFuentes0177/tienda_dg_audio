import Link from "next/link";
import { DashboardFilters } from "@/components/molecules/DashboardFilters";
import { Panel } from "@/components/molecules/Panel";
import { ActivityHero } from "@/components/organisms/dashboard/ActivityHero";
import { CatalogPhotos } from "@/components/organisms/dashboard/CatalogPhotos";
import { EventList } from "@/components/organisms/dashboard/EventList";
import { HourHeatmap } from "@/components/organisms/dashboard/HourHeatmap";
import { RankingList } from "@/components/organisms/dashboard/RankingList";
import { StatusCards } from "@/components/organisms/dashboard/StatusCards";
import type { DashboardData } from "@/types/dashboard.types";
import styles from "./DashboardTemplate.module.css";

const FEW_CLICKS = 30;

const hoursSummary = ({ hours, whatsapp }: DashboardData) => {
  if (!hours.best) return "Aún no hay clics en este periodo.";
  if (hours.max === 1) return "Cada clic cayó en un horario distinto; todavía no hay una hora fuerte.";
  const base = `El horario más fuerte es ${hours.best.day.toLowerCase()} de ${hours.best.block}, con ${hours.best.count} clics.`;
  return whatsapp.total < FEW_CLICKS ? `${base} Con tan pocos clics, tómalo como pista.` : base;
};

const topFact = ({ pages, sources }: DashboardData) =>
  pages.some((p) => p.selected)
    ? { label: "Botón más usado", value: sources[0]?.label ?? null }
    : { label: "Página con más clics", value: pages[0]?.label ?? null };

export const DashboardTemplate = ({ data }: { data: DashboardData }) => (
  <div className={styles.page}>
    <header className={styles.head}>
      <h1 className={styles.title}>Resumen</h1>
      <p className={styles.updated}>Datos al {data.updatedLabel}</p>
    </header>

    <div className={styles.stack}>
      <StatusCards pending={data.pending} catalog={data.catalog} blog={data.blog} />

      <div>
        <DashboardFilters ranges={data.ranges} active={data.activeFilters} />
        <ActivityHero
          whatsapp={data.whatsapp}
          quotes={data.quotes}
          rangeLabel={data.rangeLabel}
          previousLabel={data.previousLabel}
          top={topFact(data)}
          filtered={data.activeFilters.length > 0}
        />
      </div>

      <div className={styles.split}>
        <Panel title="Páginas que generan clics" subtitle="Elige una para ver solo su actividad">
          <RankingList items={data.pages} detailsTitle="Con estos botones" previousLabel={data.previousLabel} />
        </Panel>
        <Panel title="Botones que se usan" subtitle="Cuenta clics, no mensajes enviados">
          <RankingList items={data.sources} detailsTitle="En estas páginas" previousLabel={data.previousLabel} />
        </Panel>
      </div>

      <div className={styles.split}>
        <Panel title="Cuándo te buscan" subtitle={hoursSummary(data)}>
          <HourHeatmap grid={data.hours} />
        </Panel>
        <Panel title="Últimos clics a WhatsApp">
          <EventList items={data.feed} empty="Aún no hay clics registrados." />
        </Panel>
      </div>

      <div className={styles.split}>
        <Panel title="Fotos del catálogo" subtitle="Productos activos por categoría" action={<Link href="/admin/products?foto=sin&estado=visibles">Ver sin foto</Link>}>
          <CatalogPhotos categories={data.catalog.categories} />
        </Panel>
        <Panel title="Cotizaciones" subtitle="Primero las que faltan por atender" action={<Link href="/admin/quotes">Ver todas</Link>}>
          <EventList
            items={data.recentQuotes.map((q) => ({
              id: q.id, title: q.customer, detail: q.products, ago: q.ago, exact: q.exact,
              tag: <span className={q.pending ? styles.pending : styles.attended}>{q.pending ? "Pendiente" : "Atendida"}</span>,
            }))}
            empty="Aún no hay cotizaciones."
          />
        </Panel>
      </div>
    </div>
  </div>
);
