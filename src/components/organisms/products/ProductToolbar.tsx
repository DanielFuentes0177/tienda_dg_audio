"use client";

import { Images, List, Search } from "lucide-react";
import type { FacetOption, ProductFilters } from "@/lib/products/filters";
import styles from "./ProductToolbar.module.css";

export type ProductView = "lista" | "fotos";

interface ProductToolbarProps {
  filters: ProductFilters;
  counts: Record<ProductFilters["status"], number>;
  categories: FacetOption[];
  brands: FacetOption[];
  shown: number;
  hasFilters: boolean;
  view: ProductView;
  onChange: (patch: Partial<ProductFilters>) => void;
  onClear: () => void;
  onView: (view: ProductView) => void;
}

const TABS: { value: ProductFilters["status"]; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "visibles", label: "En la tienda" },
  { value: "ocultos", label: "Ocultos" },
];
const n = (v: number) => v.toLocaleString("es-MX");

export const ProductToolbar = ({ filters, counts, categories, brands, shown, hasFilters, view, onChange, onClear, onView }: ProductToolbarProps) => (
  <div className={styles.toolbar}>
    <div className={styles.row}>
      <div className={styles.tabs} role="group" aria-label="Estado">
        {TABS.map((t) => (
          <button key={t.value} type="button" className={styles.tab} aria-pressed={filters.status === t.value} onClick={() => onChange({ status: t.value })}>
            {t.label} <span>{n(counts[t.value])}</span>
          </button>
        ))}
      </div>
      <div className={styles.views} role="group" aria-label="Vista">
        <button type="button" aria-pressed={view === "lista"} onClick={() => onView("lista")}><List size={17} aria-hidden /> Lista</button>
        <button type="button" aria-pressed={view === "fotos"} onClick={() => onView("fotos")}><Images size={17} aria-hidden /> Fotos</button>
      </div>
    </div>

    <div className={styles.row}>
      <label className={styles.search}>
        <Search size={18} aria-hidden />
        <input type="search" placeholder="Buscar por nombre, marca o modelo" value={filters.q} onChange={(e) => onChange({ q: e.target.value })} aria-label="Buscar productos" />
      </label>
      <select className={styles.select} aria-label="Categoría" data-on={Boolean(filters.category)} value={filters.category} onChange={(e) => onChange({ category: e.target.value })}>
        <option value="">Todas las categorías</option>
        {categories.map((o) => <option key={o.value} value={o.value}>{o.label} ({n(o.count)})</option>)}
      </select>
      <select className={styles.select} aria-label="Marca" data-on={Boolean(filters.brand)} value={filters.brand} onChange={(e) => onChange({ brand: e.target.value })}>
        <option value="">Todas las marcas</option>
        {brands.map((o) => <option key={o.value} value={o.value}>{o.label} ({n(o.count)})</option>)}
      </select>
      <select className={styles.select} aria-label="Foto" data-on={filters.photo !== "todas"} value={filters.photo} onChange={(e) => onChange({ photo: e.target.value as ProductFilters["photo"] })}>
        <option value="todas">Con y sin foto</option>
        <option value="con">Con foto</option>
        <option value="sin">Sin foto</option>
      </select>
      <select className={styles.select} aria-label="Orden" value={filters.sort} onChange={(e) => onChange({ sort: e.target.value as ProductFilters["sort"] })}>
        <option value="recientes">Más recientes primero</option>
        <option value="nombre">Por nombre</option>
        <option value="marca">Por marca</option>
      </select>
    </div>

    <p className={styles.count} aria-live="polite">
      {n(shown)} {shown === 1 ? "producto" : "productos"}
      {hasFilters && <button type="button" onClick={onClear}>Quitar filtros</button>}
    </p>
  </div>
);
