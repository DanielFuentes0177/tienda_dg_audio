/**
 * Datos únicos del sitio (fuente de verdad para Navbar, Footer, WhatsApp, analítica).
 * Mantener alineado con el sitio HTML hasta terminar la migración.
 */
export const SITE = {
  name: "DG Audiosound",
  url: "https://www.dgaudiosound.com",
  email: "contacto@dgaudiosound.com",
  phoneDisplay: "+52 55 3727 0177",
  phoneTel: "+525537270177",
  whatsappUrl: "https://wa.me/525537270177",
  whatsappProjectUrl:
    "https://wa.me/525537270177?text=Hola,%20quisiera%20iniciar%20un%20proyecto%20de%20audio%20y%20video",
  location: "Ciudad de México, México",
  social: {
    facebook: "https://www.facebook.com/dgaudiosound",
    instagram: "https://www.instagram.com/dgaudiosound/",
  },
} as const;

export const TRACKING = {
  googleTagManagerId: "GTM-N65F3T7P",
  ga4MeasurementId: "G-H29S551ZJK",
  metaPixelId: "1977566363148263",
  consentStorageKey: "dg_cookie_consent",
} as const;

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Soluciones", href: "/#soluciones" },
  { label: "Aplicaciones", href: "/#aplicaciones" },
  { label: "Cursos", href: "/cursos" },
  { label: "Marcas", href: "/#marcas" },
  { label: "Tienda", href: "/tienda" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export const SCREENS_LINK: NavLinkItem = { label: "Pantallas y visualización", href: "/pantallas-y-visualizacion" };

/** Las seis internas de Pantallas y Visualización (menú y footer). */
export const SCREEN_LINKS: NavLinkItem[] = [
  { label: "Pantallas LED", href: "/pantallas-led" },
  { label: "LCD y video walls", href: "/pantallas-lcd-profesionales" },
  { label: "Pantallas interactivas", href: "/pantallas-interactivas" },
  { label: "Proyección", href: "/sistemas-de-proyeccion" },
  { label: "Distribución y control", href: "/distribucion-y-control-av" },
  { label: "Señalización digital", href: "/senalizacion-digital" },
];

/** Servicios que enlazan a Pantallas y Visualización en su bloque de soluciones relacionadas. */
export const SCREENS_RELATED_PATHS: string[] = [
  "/negocios-y-experiencias/retail",
  "/negocios-y-experiencias/restaurantes",
  "/negocios-y-experiencias/bares-antros",
  "/negocios-y-experiencias/gimnasios",
  "/corporativo-e-institucional/salas-de-juntas",
  "/corporativo-e-institucional/auditorios-corporativos",
  "/corporativo-e-institucional/educacion",
  "/eventos-y-produccion/centros-de-culto",
];

export const FOOTER_NAV_LINKS: NavLinkItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Aplicaciones", href: "/aplicaciones" },
  { label: "Cursos", href: "/cursos" },
  { label: "Nuestras Marcas", href: "/#marcas" },
  { label: "Tienda", href: "/tienda" },
  { label: "Blog DG", href: "/blog" },
];

export interface ServiceGroup {
  title: string;
  href: string;
  links: NavLinkItem[];
}

/** Directorio de servicios por especialidad: lo usan el mega menú y el footer. */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: "Residencial Premium",
    href: "/residencial-premium",
    links: [
      { label: "Cine en casa", href: "/residencial-premium/cine-en-casa" },
      { label: "Audio distribuido", href: "/residencial-premium/audio-distribuido" },
      { label: "Audio Hi-Fi", href: "/residencial-premium/audio-hi-fi" },
      { label: "Family room", href: "/residencial-premium/family-room" },
      { label: "Home office", href: "/residencial-premium/home-office" },
      { label: "Terrazas y jardines", href: "/residencial-premium/terrazas-y-jardin" },
    ],
  },
  {
    title: "Negocios y Experiencias",
    href: "/negocios-y-experiencias",
    links: [
      { label: "Restaurantes", href: "/negocios-y-experiencias/restaurantes" },
      { label: "Bares y antros", href: "/negocios-y-experiencias/bares-antros" },
      { label: "Cafeterías", href: "/negocios-y-experiencias/cafeterias" },
      { label: "Gimnasios", href: "/negocios-y-experiencias/gimnasios" },
      { label: "Barberías", href: "/negocios-y-experiencias/barberias" },
      { label: "Retail y tiendas", href: "/negocios-y-experiencias/retail" },
    ],
  },
  {
    title: "Corporativo e Institucional",
    href: "/corporativo-e-institucional",
    links: [
      { label: "Salas de juntas", href: "/corporativo-e-institucional/salas-de-juntas" },
      { label: "Oficinas corporativas", href: "/corporativo-e-institucional/oficinas-corporativas" },
      { label: "Auditorios corporativos", href: "/corporativo-e-institucional/auditorios-corporativos" },
      { label: "Hoteles", href: "/corporativo-e-institucional/hoteles" },
      { label: "Educación", href: "/corporativo-e-institucional/educacion" },
      { label: "Gobierno", href: "/corporativo-e-institucional/gobierno" },
    ],
  },
  {
    title: "Eventos y Producción",
    href: "/eventos-y-produccion",
    links: [
      { label: "Sonidos y DJ", href: "/eventos-y-produccion/sonidos-dj" },
      { label: "Músicos y vocalistas", href: "/eventos-y-produccion/musicos-vocalistas" },
      { label: "Podcast", href: "/eventos-y-produccion/podcast" },
      { label: "Streamers", href: "/eventos-y-produccion/streamers" },
      { label: "Cine independiente", href: "/eventos-y-produccion/cine-independiente" },
      { label: "Centros de culto", href: "/eventos-y-produccion/centros-de-culto" },
    ],
  },
];

/** Columnas del mega menú y del footer: las 4 especialidades más las soluciones transversales. */
export const SERVICE_MENU_GROUPS: ServiceGroup[] = [
  ...SERVICE_GROUPS,
  {
    title: "Pantallas e Iluminación",
    href: SCREENS_LINK.href,
    links: [...SCREEN_LINKS, { label: "Iluminación (Pronto)", href: "/iluminacion" }],
  },
];

export const SERVICE_DIRECTORY_LINK: NavLinkItem = { label: "Ver directorio completo", href: "/aplicaciones" };

export const SERVICE_DIRECTORY_SUMMARY = `${SERVICE_GROUPS.reduce((n, g) => n + g.links.length, 0)} aplicaciones en ${SERVICE_GROUPS.length} especialidades, más pantallas e iluminación`;

export const FOOTER_LEGAL_LINKS: NavLinkItem[] = [
  { label: "Aviso de Privacidad", href: "/aviso-de-privacidad" },
  { label: "Términos y Condiciones", href: "/terminos-y-condiciones" },
];

export const FOOTER_DESCRIPTION =
  "Diseñamos e integramos soluciones de audio, video e iluminación para hogares, negocios, empresas y producción.";

import { SERVICE_PATHS } from "@/content/servicePaths";

/**
 * Rutas que sirve esta app Next. TODO lo demás lo sirve (por proxy) el sitio HTML
 * hasta terminar la migración: se enlaza con <a> (navegación completa, sin prefetch
 * de Next). Al migrar una página, añade aquí su prefijo.
 */
export const NEXT_ROUTE_PREFIXES = ["/tienda", "/blog", "/checkout", "/login", "/admin", "/aviso-de-privacidad", "/terminos-y-condiciones", "/contacto", ...SERVICE_PATHS];

/** Páginas de servicio (barra de navegación adaptable al fondo y CTA a su propio formulario). */
export const isServiceRoute = (pathname: string): boolean =>
  SERVICE_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export const isNextRoute = (href: string): boolean => {
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const path = href.split(/[?#]/)[0];
  return NEXT_ROUTE_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));
};
