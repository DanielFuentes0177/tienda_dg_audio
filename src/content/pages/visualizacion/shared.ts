import type { IconCard, ServiceImage, ServicePageContent } from "@/types/service.types";

/** Base común de las páginas de Pantallas y Visualización (estructura enviada por el cliente, dic-2026). */
export const HUB_PATH = "/pantallas-y-visualizacion";
export const HUB_NAME = "Pantallas y Visualización";

const PHOTO_SIZES: Record<string, [number, number]> = {
  "auditorios-corporativos/sala-magna-corporativa-dg-audiosound": [1602, 982],
  "bares-y-antros/control-por-zonas-bar-antro": [1619, 971],
  "bares-y-antros/eventos-deportivos-mundial-bares-antros": [1577, 997],
  "cafeterias/pantallas-menu-cafeteria-dg-audiosound": [1619, 971],
  "cine-en-casa/sala-cine-en-casa-proyector-4k-dg-audiosound": [1511, 1041],
  "educacion/aulas-interactivas-audio-video-dg-audiosound": [1602, 982],
  "educacion/pantallas-inteligentes-sharp-nec-aulas-dg-audiosound": [1577, 997],
  "gobierno/salas-prensa-gobierno-audio-video-dg-audiosound": [1602, 982],
  "oficinas-corporativas/senalizacion-digital-oficinas-corporativas-dg-audiosound": [1619, 971],
  "retail/aparador-retail-pantallas-video": [1602, 982],
  "retail/retail-promociones-temporada-alta-pantallas": [1577, 997],
  "retail/sala-espera-retail-audio-video": [1602, 982],
  "retail/showroom-retail-audio-video": [1602, 982],
  "salas-de-juntas/huddle-room-corporativo-dg-audiosound": [1602, 982],
  "salas-de-juntas/sala-directiva-audio-video-dg-audiosound": [1602, 982],
  "streamers/audio-video-streamers-captura": [1619, 971],
  "terraza-y-jardin/proyector-terraza-jardin-dg-audiosound": [700, 420],
};

export const photo = (path: string, alt: string): ServiceImage => {
  const [width, height] = PHOTO_SIZES[path];
  return { src: `/assets/Imagenes/aplicaciones/${path}.webp`, alt, width, height };
};

export const card = (icon: string, title: string, text: string): IconCard => ({ icon: `fa-solid ${icon}`, title, text });

export interface ScreenPageSpec {
  path: string;
  /** Nombre corto: migas, formulario y datos estructurados. */
  name: string;
  seo: { title: string; description: string; image: ServiceImage };
  /** Texto de WhatsApp: "Hola DG Audiosound, me interesa cotizar …". */
  quote: string;
  hero: { lead: string; accent: string; tail: string; paragraphs: string[]; ctaLabel: string };
  intro: { eyebrow: string; lead: string; accent: string; paragraphs: string[]; image: ServiceImage; benefits: IconCard[] };
  extra: NonNullable<ServicePageContent["extra"]>;
  problem: ServicePageContent["problem"];
  includes: ServicePageContent["includes"];
  areas: { title: string; subtitle: string; items: { image: ServiceImage; label: string }[] };
  checks: string[];
  faq: { question: string; answer: string }[];
  projectTypes: string[];
  landings?: ServicePageContent["landings"];
  tables?: ServicePageContent["tables"];
  /** Párrafo propio del panel "Diferenciador". */
  dark?: string;
  /** El proceso de trabajo solo se muestra en la página principal, para no repetirlo. */
  withProcess?: boolean;
}

export function screenPage(s: ScreenPageSpec): ServicePageContent {
  const url = `https://www.dgaudiosound.com${s.path}`;
  const message = `Hola DG Audiosound, me interesa cotizar ${s.quote}.`;
  const crumbs = [{ name: "Inicio", href: "/" }, { name: HUB_NAME, href: HUB_PATH }];
  return {
    path: s.path,
    seo: { title: s.seo.title, description: s.seo.description, ogImage: s.seo.image.src, ogImageAlt: s.seo.image.alt },
    breadcrumbs: s.path === HUB_PATH ? crumbs : [...crumbs, { name: s.name, href: s.path }],
    jsonLd: [
      { "@type": "Organization", "@id": "https://www.dgaudiosound.com/#organization", name: "DG Audiosound", url: "https://www.dgaudiosound.com/", email: "contacto@dgaudiosound.com", telephone: "+52 55 3727 0177" },
      {
        "@type": "Service", "@id": `${url}#service`, name: s.name, url,
        provider: { "@id": "https://www.dgaudiosound.com/#organization" },
        serviceType: s.includes.items.map((i) => i.title),
        areaServed: [{ "@type": "City", name: "Ciudad de México" }, { "@type": "AdministrativeArea", name: "Estado de México" }, { "@type": "Country", name: "México" }],
      },
    ],
    floatMessage: message,
    landings: s.landings,
    tables: s.tables,
    hero: {
      kicker: s.path === HUB_PATH ? "Soluciones" : HUB_NAME,
      title: [{ text: s.hero.lead }, { text: s.hero.accent, accent: true }, { text: s.hero.tail }],
      paragraphs: s.hero.paragraphs,
      badges: [],
      slides: [s.seo.image.src],
      ctaLabel: s.hero.ctaLabel,
      ctaIcon: "fa-brands fa-whatsapp",
      ctaMessage: message,
    },
    intro: {
      eyebrow: s.intro.eyebrow,
      title: [{ text: s.intro.lead }, { text: s.intro.accent, accent: true }],
      paragraphs: s.intro.paragraphs,
      image: s.intro.image,
      benefits: s.intro.benefits,
    },
    problem: s.problem,
    extra: s.extra,
    includes: s.includes,
    areas: { eyebrow: "Dónde se usan", ...s.areas },
    process: !s.withProcess ? undefined : {
      eyebrow: "Cómo trabajamos",
      title: "De la idea al sistema funcionando",
      subtitle: "Un proceso claro para que sepas qué se va a instalar antes de comprar.",
      steps: [
        { ...card("fa-comments", "Diagnóstico", "Uso, medidas, fotos del lugar y equipos existentes."), num: "1" },
        { ...card("fa-ruler-combined", "Diseño", "Formato, ubicación, señal y control que conviene."), num: "2" },
        { ...card("fa-file-contract", "Propuesta", "Equipos y alcance por escrito."), num: "3" },
        { ...card("fa-screwdriver-wrench", "Instalación", "Montaje, cableado y conexiones."), num: "4" },
        { ...card("fa-sliders", "Configuración", "Ajuste de imagen, fuentes y control."), num: "5" },
        { ...card("fa-user-check", "Capacitación", "Tu equipo aprende a operarlo y a reportar fallas."), num: "6" },
      ],
      quote: "\"La mejor pantalla es la que se ve bien desde donde está tu público y se usa sin complicaciones.\"",
      ctaLabel: "Iniciar mi proyecto por WhatsApp",
      ctaMessage: message,
    },
    differentiator: {
      dark: {
        eyebrow: "Diferenciador",
        title: "La imagen es parte de un sistema audiovisual",
        paragraphs: s.dark
          ? [s.dark]
          : [
              "Además de la pantalla resolvemos sonido, distribución de señal, control y cableado, para que no tengas que coordinar varios proveedores.",
              "Si ya cuentas con equipos, revisamos qué se puede aprovechar antes de proponer cambios.",
            ],
      },
      gold: { eyebrow: "Confianza", title: "Qué revisamos contigo", items: s.checks },
    },
    faq: { eyebrow: "Preguntas frecuentes", title: `Dudas sobre ${s.name.toLowerCase().replace("lcd", "LCD")}`, subtitle: "Lo que conviene saber antes de cotizar.", items: s.faq },
    contact: {
      title: [{ text: "Diseñemos tu " }, { text: "proyecto", accent: true }],
      subtitle: "Completa el formulario y te contactamos por WhatsApp para revisar medidas, ubicación y uso.",
      badge: "Contacto",
      panelTitle: [{ text: "Hablemos de tu \n" }, { text: "proyecto visual", accent: true }],
      panelText: "Platícanos dónde irá, cuántas personas lo van a ver y para qué lo vas a usar. Con eso te orientamos.",
      methods: [
        { icon: "fa-brands fa-whatsapp", label: "WhatsApp DG Audiosound", detail: "+52 55 3727 0177 — respuesta rápida" },
        { icon: "fa-solid fa-envelope", label: "Correo de Atención", detail: "contacto@dgaudiosound.com" },
        { icon: "fa-solid fa-location-dot", label: "Área de Cobertura", detail: "Ciudad de México, Estado de México y proyectos comerciales en todo México" },
      ],
      formTitle: "Solicita asesoría",
      formDescription: "Completa el formulario y se abrirá WhatsApp con tu mensaje.",
      labels: { "cb-name": "Nombre / Contacto *", "cb-company": "Empresa / Proyecto *", "cb-phone": "WhatsApp / Teléfono *", "cb-city": "Ciudad *", "cb-project": "Tipo de proyecto", "cb-message": "Detalles del proyecto" },
      placeholders: { "cb-name": "Tu nombre", "cb-company": "Nombre de la empresa", "cb-phone": "55 0000 0000", "cb-city": "Ej. Ciudad de México", "cb-message": "Ej. Tipo de espacio, medidas aproximadas, cuántas personas lo verán y qué equipos ya tienes." },
      selectPlaceholder: "",
      projectTypes: [...s.projectTypes, "Otro"].map((v) => ({ value: v, label: v })),
      required: { "cb-name": true, "cb-company": true, "cb-phone": true, "cb-city": true, "cb-project": true, "cb-message": true },
      submitLabel: "Solicitar Asesoría Técnica",
      pageHeading: s.name,
    },
  };
}
