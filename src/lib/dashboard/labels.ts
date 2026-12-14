import { FOOTER_NAV_LINKS, NAV_LINKS, SCREENS_LINK, SCREEN_LINKS, SERVICE_GROUPS } from "@/content/site";

const SOURCES: Record<string, string> = {
  flotante: "Botón flotante",
  inicio: "Botón principal de la página",
  proceso: "Sección Proceso",
  contacto: "Sección Contacto",
  soluciones: "Sección Soluciones",
  formulario: "Formulario de contacto",
  menu: "Menú superior",
  pie: "Pie de página",
  "cotizacion-carrito": "Cotización del carrito",
  enlace: "Otro enlace",
};

const humanize = (slug: string) => {
  const text = slug.replace(/-/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const sourceLabel = (source: string) => SOURCES[source] ?? humanize(source);

const PAGES = new Map<string, { label: string; section: string }>();
for (const l of [...NAV_LINKS, ...FOOTER_NAV_LINKS]) {
  if (!l.href.includes("#") && !PAGES.has(l.href)) PAGES.set(l.href, { label: l.label, section: "Sitio" });
}
for (const l of [SCREENS_LINK, ...SCREEN_LINKS]) PAGES.set(l.href, { label: l.label, section: "Pantallas" });
for (const g of SERVICE_GROUPS) {
  for (const l of g.links) PAGES.set(l.href, { label: l.label, section: g.title });
  PAGES.set(g.href, { label: g.title, section: "Soluciones" });
}

/** Nombre legible de una ruta; `names` trae los títulos reales de productos y artículos. */
export const pageLabel = (path: string, names: Map<string, string>): { label: string; section: string } => {
  const known = PAGES.get(path);
  if (known) return known;
  const slug = path.split("/").filter(Boolean).pop() ?? "";
  const label = names.get(path) ?? humanize(slug);
  if (path.startsWith("/tienda/producto/")) return { label: names.get(path) ?? "Producto eliminado", section: "Tienda" };
  if (path.startsWith("/blog/")) return { label, section: "Blog" };
  return { label, section: "Sitio" };
};
