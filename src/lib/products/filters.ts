/** Filtros de la pantalla Productos del admin (puros: sin React ni BD). Se guardan en la URL. */
import type { Product } from "@/types/product.types";

export interface ProductFilters {
  q: string;
  status: "todos" | "visibles" | "ocultos";
  photo: "todas" | "con" | "sin";
  category: string;
  brand: string;
  sort: "recientes" | "nombre" | "marca";
}

export const EMPTY_FILTERS: ProductFilters = { q: "", status: "todos", photo: "todas", category: "", brand: "", sort: "recientes" };
/** Valor de filtro para "sin categoría" o "sin marca". */
export const NONE = "__sin__";

const PARAMS: Record<keyof ProductFilters, string> = { q: "q", status: "estado", photo: "foto", category: "categoria", brand: "marca", sort: "orden" };
const ALLOWED: Partial<Record<keyof ProductFilters, string[]>> = {
  status: ["todos", "visibles", "ocultos"], photo: ["todas", "con", "sin"], sort: ["recientes", "nombre", "marca"],
};

export const filtersFromParams = (params: Record<string, string | string[] | undefined>): ProductFilters => {
  const out: Record<string, string> = { ...EMPTY_FILTERS };
  for (const [key, param] of Object.entries(PARAMS)) {
    const value = params[param];
    const allowed = ALLOWED[key as keyof ProductFilters];
    if (typeof value === "string" && (!allowed || allowed.includes(value))) out[key] = value.slice(0, 200);
  }
  return out as unknown as ProductFilters;
};

export const filtersToQuery = (f: ProductFilters): string => {
  const q = new URLSearchParams();
  for (const key of Object.keys(PARAMS) as (keyof ProductFilters)[]) if (f[key] !== EMPTY_FILTERS[key]) q.set(PARAMS[key], f[key]);
  const s = q.toString();
  return s ? `?${s}` : "";
};

export const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const searchText = new WeakMap<Product, string>();
const textOf = (p: Product) => {
  let text = searchText.get(p);
  if (text === undefined) {
    text = normalize([p.name, p.brand, p.model, p.category, p.subcategory, p.description].filter(Boolean).join(" "));
    searchText.set(p, text);
  }
  return text;
};

const matchesValue = (value: string | null, filter: string) => !filter || (filter === NONE ? !value : value === filter);

/** `keep`: productos que siguen a la vista aunque ya no cumplan el filtro de foto (se les acaba de subir). */
export const filterProducts = (products: Product[], f: ProductFilters, keep: ReadonlySet<string> = new Set()): Product[] => {
  const words = normalize(f.q).split(/\s+/).filter(Boolean);
  const list = products.filter((p) =>
    (f.status === "todos" || p.isActive === (f.status === "visibles")) &&
    (f.photo === "todas" || Boolean(p.imageUrl) === (f.photo === "con") || keep.has(p.id)) &&
    matchesValue(p.category, f.category) &&
    matchesValue(p.brand, f.brand) &&
    words.every((w) => textOf(p).includes(w)));
  if (f.sort === "recientes") return list; // la API ya los entrega así
  const byName = (a: Product, b: Product) => a.name.localeCompare(b.name, "es");
  return list.sort(f.sort === "nombre" ? byName : (a, b) => (a.brand ?? "￿").localeCompare(b.brand ?? "￿", "es") || byName(a, b));
};

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

/** Opciones con conteo, respetando los demás filtros activos. */
export const facet = (products: Product[], f: ProductFilters, key: "category" | "brand"): FacetOption[] => {
  const counts = new Map<string, number>();
  for (const p of filterProducts(products, { ...f, [key]: "", sort: "recientes" })) {
    const v = p[key] || NONE;
    counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  if (f[key] && !counts.has(f[key])) counts.set(f[key], 0);
  const none = key === "category" ? "Sin categoría" : "Sin marca";
  return [...counts].map(([value, count]) => ({ value, label: value === NONE ? none : value, count })).sort((a, b) => a.label.localeCompare(b.label, "es"));
};

export const productPhotos = (p: Pick<Product, "images" | "imageUrl">): string[] =>
  Array.isArray(p.images) && p.images.length > 0 ? p.images : p.imageUrl ? [p.imageUrl] : [];
