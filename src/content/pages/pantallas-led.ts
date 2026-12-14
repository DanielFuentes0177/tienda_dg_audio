import type { ServicePageContent } from "@/types/service.types";
import { LCD_VS_LED, PITCH_TABLE } from "./visualizacion/tables";

/** Página /pantallas-led (solución transversal, fuera de los 4 grupos; no la genera generate.py). */
export const pantallasLed: ServicePageContent = {
  "path": "/pantallas-led",
  "seo": {
    "title": "Pantallas LED en CDMX: Venta e Instalación | DG Audiosound",
    "description": "Pantallas LED para interior, exterior y salas de juntas en CDMX y México: asesoría, instalación, control de contenido y audio integrado. Cotiza por WhatsApp.",
    "ogImage": "/assets/Imagenes/aplicaciones/retail/aparador-retail-pantallas-video.webp",
    "ogImageAlt": "Pantallas LED para aparadores y puntos de venta"
  },
  "breadcrumbs": [
    {
      "name": "Inicio",
      "href": "/"
    },
    {
      "name": "Pantallas y Visualización",
      "href": "/pantallas-y-visualizacion"
    },
    {
      "name": "Pantallas LED",
      "href": "/pantallas-led"
    }
  ],
  "jsonLd": [
    {
      "@type": "Organization",
      "@id": "https://www.dgaudiosound.com/#organization",
      "name": "DG Audiosound",
      "url": "https://www.dgaudiosound.com/",
      "email": "contacto@dgaudiosound.com",
      "telephone": "+52 55 3727 0177"
    },
    {
      "@type": "Service",
      "@id": "https://www.dgaudiosound.com/pantallas-led#service",
      "name": "Venta e instalación de pantallas LED",
      "url": "https://www.dgaudiosound.com/pantallas-led",
      "provider": {
        "@id": "https://www.dgaudiosound.com/#organization"
      },
      "serviceType": [
        "Pantallas LED para interior",
        "Pantallas LED para exterior",
        "Video walls",
        "Pantallas para salas de juntas"
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Ciudad de México"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Estado de México"
        },
        {
          "@type": "Country",
          "name": "México"
        }
      ]
    }
  ],
  "floatMessage": "Hola DG Audiosound, me interesa cotizar una pantalla LED para mi proyecto.",
  "hero": {
    "kicker": "Soluciones: Pantallas LED",
    "title": [
      {
        "text": "Venta e instalación de "
      },
      {
        "text": "pantallas LED",
        "accent": true
      },
      {
        "text": " para interior, exterior y escenarios."
      }
    ],
    "paragraphs": [
      "Diseñamos e instalamos pantallas LED y video walls para negocios, empresas, auditorios, centros de culto y espacios de entretenimiento.",
      "Definimos tamaño, paso de pixel, brillo, estructura, alimentación eléctrica y control de contenido según la distancia de visión y el uso real de tu espacio."
    ],
    "badges": [],
    "slides": [
      "/assets/Imagenes/aplicaciones/retail/aparador-retail-pantallas-video.webp"
    ],
    "ctaLabel": "Cotizar mi Pantalla",
    "ctaIcon": "fa-brands fa-whatsapp",
    "ctaMessage": "Hola DG Audiosound, me interesa cotizar una pantalla LED para mi proyecto."
  },
  "intro": {
    "eyebrow": "Imagen que se ve desde lejos",
    "title": [
      {
        "text": "La pantalla correcta depende de "
      },
      {
        "text": "cómo se va a ver",
        "accent": true
      }
    ],
    "paragraphs": [
      "Una pantalla LED se arma por módulos, así que puede tomar el tamaño y la proporción que pide el espacio, sin los marcos de un conjunto de televisores.",
      "En DG Audiosound revisamos distancia, iluminación, contenido y montaje antes de proponer un modelo, y la integramos con tu audio, video y control."
    ],
    "image": {
      "src": "/assets/Imagenes/aplicaciones/retail/retail-promociones-temporada-alta-pantallas.webp",
      "alt": "Pantalla con promociones en una tienda",
      "width": 1577,
      "height": 997
    },
    "benefits": [
      {
        "icon": "fa-solid fa-ruler-combined",
        "title": "Tamaño a medida",
        "text": "Se configura por módulos según el muro, el escenario o la fachada."
      },
      {
        "icon": "fa-solid fa-sun",
        "title": "Brillo según el lugar",
        "text": "Interior, aparador con luz natural o exterior requieren niveles distintos."
      },
      {
        "icon": "fa-solid fa-sliders",
        "title": "Contenido administrable",
        "text": "Cambia videos, menús o promociones desde una computadora o reproductor."
      },
      {
        "icon": "fa-solid fa-volume-high",
        "title": "Audio y video juntos",
        "text": "Un solo proyecto para pantalla, sonido, cableado y control."
      }
    ]
  },
  "problem": {
    "eyebrow": "Antes de comprar",
    "title": "No toda pantalla LED sirve para cualquier espacio",
    "paragraphs": [
      "El paso de pixel (la separación entre puntos de luz, en milímetros) define qué tan cerca se puede ver la imagen con nitidez. Mientras más cerca esté el público, menor debe ser el paso.",
      "El brillo, la protección contra agua y polvo, el peso sobre la estructura y el servicio de mantenimiento cambian el resultado tanto como la resolución."
    ],
    "cards": [
      {
        "icon": "fa-solid fa-users",
        "title": "Distancia de visión",
        "text": "Elegimos el paso de pixel según desde dónde se mira la pantalla."
      },
      {
        "icon": "fa-solid fa-sun",
        "title": "Entorno",
        "text": "Sol directo, lluvia, polvo y temperatura determinan el tipo de gabinete."
      },
      {
        "icon": "fa-solid fa-screwdriver-wrench",
        "title": "Montaje y servicio",
        "text": "Revisamos muro o estructura, acceso para mantenimiento y energía disponible."
      }
    ]
  },
  "extra": {
    "eyebrow": "Pantallas gigantes",
    "title": "Pantallas LED para publicidad y eventos",
    "subtitle": "Los usos más pedidos de las pantallas LED y lo que cambia en cada uno.",
    "items": [
      {
        "icon": "fa-solid fa-bullhorn",
        "title": "Pantallas LED publicitarias",
        "text": "Para fachadas y aparadores, con brillo suficiente para verse de día."
      },
      {
        "icon": "fa-solid fa-music",
        "title": "Pantallas para eventos",
        "text": "Fondo de escenario para conciertos, conferencias y salones."
      },
      {
        "icon": "fa-solid fa-church",
        "title": "Pantallas LED para iglesias",
        "text": "Letras, video y transmisión en vivo visibles desde toda la sala."
      },
      {
        "icon": "fa-solid fa-store",
        "title": "Pantallas para locales comerciales",
        "text": "Muros de video para tiendas, restaurantes, bares y gimnasios."
      }
    ]
  },
  "tables": [PITCH_TABLE, LCD_VS_LED],
  "includes": {
    "eyebrow": "Tipos de pantalla",
    "title": "Opciones según tu proyecto",
    "subtitle": "Te orientamos sobre el formato que conviene a tu espacio y presupuesto.",
    "items": [
      {
        "icon": "fa-solid fa-tv",
        "title": "Pantallas LED para interior",
        "text": "Para tiendas, recepciones, restaurantes, auditorios y salones, con vista a corta y media distancia."
      },
      {
        "icon": "fa-solid fa-sun",
        "title": "Pantallas LED para exterior",
        "text": "Mayor brillo y gabinetes protegidos para fachadas, accesos y publicidad."
      },
      {
        "icon": "fa-solid fa-users",
        "title": "Pantalla LED para sala de juntas",
        "text": "Formato de gran tamaño para presentaciones y videoconferencia sin depender de un proyector."
      },
      {
        "icon": "fa-solid fa-music",
        "title": "Pantallas para escenario",
        "text": "Para foros, iglesias, antros y salones de eventos, coordinadas con audio e iluminación."
      },
      {
        "icon": "fa-solid fa-desktop",
        "title": "Video walls",
        "text": "Composiciones de gran formato para mostrar un contenido o varias fuentes a la vez."
      },
      {
        "icon": "fa-solid fa-diagram-project",
        "title": "Control y contenido",
        "text": "Procesador de video, reproductores, distribución de señal y operación sencilla."
      }
    ]
  },
  "areas": {
    "eyebrow": "Dónde se usan",
    "title": "Aplicaciones de las pantallas LED",
    "subtitle": "Comunicar, presentar, vender o ambientar: cada uso pide una configuración distinta.",
    "items": [
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/retail/aparador-retail-pantallas-video.webp",
          "alt": "Pantallas en aparador de tienda",
          "width": 1602,
          "height": 982
        },
        "label": "Retail y aparadores"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/restaurantes/restaurante-mundial-eventos-deportivos.webp",
          "alt": "Pantallas en restaurante durante un evento deportivo",
          "width": 1577,
          "height": 997
        },
        "label": "Restaurantes y bares"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/salas-de-juntas/sala-juntas-corporativa-audio-video-dg-audiosound.webp",
          "alt": "Pantalla en sala de juntas corporativa",
          "width": 1511,
          "height": 1041
        },
        "label": "Salas de juntas"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/auditorios-corporativos/auditorio-empresarial-dg-audiosound.webp",
          "alt": "Pantalla en auditorio empresarial",
          "width": 1602,
          "height": 982
        },
        "label": "Auditorios"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/bares-y-antros/pista-antro-sonido-iluminacion.webp",
          "alt": "Pista de antro con sonido e iluminación",
          "width": 1602,
          "height": 982
        },
        "label": "Antros y escenarios"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/gimnasios/area-cardio-gimnasio-pantallas-audio.webp",
          "alt": "Pantallas en el área de cardio de un gimnasio",
          "width": 1619,
          "height": 972
        },
        "label": "Gimnasios"
      }
    ]
  },
  "process": {
    "eyebrow": "Cómo trabajamos",
    "title": "De la medida a la pantalla encendida",
    "subtitle": "Un proceso claro para que sepas qué se va a instalar antes de comprar.",
    "steps": [
      {
        "icon": "fa-solid fa-comments",
        "title": "Diagnóstico",
        "text": "Uso, medidas, fotos del lugar y distancia de visión.",
        "num": "1"
      },
      {
        "icon": "fa-solid fa-ruler-combined",
        "title": "Dimensionamiento",
        "text": "Tamaño, resolución, paso de pixel y brillo.",
        "num": "2"
      },
      {
        "icon": "fa-solid fa-file-contract",
        "title": "Propuesta",
        "text": "Equipos, estructura y alcance por escrito.",
        "num": "3"
      },
      {
        "icon": "fa-solid fa-screwdriver-wrench",
        "title": "Instalación",
        "text": "Montaje, cableado y conexión del control de video.",
        "num": "4"
      },
      {
        "icon": "fa-solid fa-sliders",
        "title": "Configuración",
        "text": "Ajuste de imagen, fuentes y contenido.",
        "num": "5"
      },
      {
        "icon": "fa-solid fa-user-check",
        "title": "Capacitación",
        "text": "Tu equipo aprende a encender, cambiar contenido y reportar fallas.",
        "num": "6"
      }
    ],
    "quote": "\"Una buena pantalla se elige por la distancia desde la que se mira, no solo por su tamaño.\"",
    "ctaLabel": "Iniciar mi proyecto por WhatsApp",
    "ctaMessage": "Hola DG Audiosound, me interesa cotizar una pantalla LED para mi proyecto."
  },
  "differentiator": {
    "dark": {
      "eyebrow": "Diferenciador",
      "title": "La pantalla es parte de un sistema audiovisual",
      "paragraphs": [
        "Además de la pantalla resolvemos sonido, distribución de señal, control y cableado, para que no tengas que coordinar varios proveedores.",
        "Si ya cuentas con equipos, revisamos qué se puede aprovechar antes de proponer cambios."
      ]
    },
    "gold": {
      "eyebrow": "Confianza",
      "title": "Qué revisamos contigo",
      "items": [
        "Distancia y ángulos de visión",
        "Luz del lugar y brillo necesario",
        "Peso y tipo de montaje",
        "Alimentación eléctrica",
        "Fuentes de video y contenido",
        "Acceso para mantenimiento"
      ]
    }
  },
  "faq": {
    "eyebrow": "Preguntas frecuentes",
    "title": "Dudas sobre pantallas LED",
    "subtitle": "Lo que conviene saber antes de cotizar.",
    "items": [
      {
        "question": "¿Cuánto cuesta una pantalla LED en México?",
        "answer": "Depende del tamaño en metros cuadrados, el paso de pixel, si es para interior o exterior, la estructura y la instalación. Con medidas, fotos y uso previsto preparamos una propuesta por escrito."
      },
      {
        "question": "¿Qué paso de pixel necesito?",
        "answer": "Como referencia, la distancia mínima de visión en metros es parecida al paso en milímetros: una pantalla de 3 mm se ve bien a partir de unos 3 metros. Lo confirmamos según tu contenido."
      },
      {
        "question": "¿En qué se diferencia de un video wall de televisores?",
        "answer": "El video wall con pantallas LCD tiene líneas entre monitores. Una pantalla LED modular forma una sola imagen sin marcos y admite medidas más libres."
      },
      {
        "question": "¿Se puede instalar en exterior?",
        "answer": "Sí, con gabinetes con protección para intemperie y brillo suficiente para verse con luz de día. También revisamos estructura, energía y permisos del inmueble."
      },
      {
        "question": "¿Cómo cambio el contenido?",
        "answer": "Desde una computadora, un reproductor o un sistema de señalización digital, según la frecuencia con la que cambies videos y promociones."
      },
      {
        "question": "¿Dan servicio en todo México?",
        "answer": "Atendemos Ciudad de México y Estado de México, y evaluamos proyectos en el resto del país."
      },
      {
        "question": "¿Venden pantallas gigantes para publicidad?",
        "answer": "Sí. Instalamos pantallas LED para publicidad en interior y exterior; el tamaño, el brillo y el paso de pixel se definen según el lugar."
      },
      {
        "question": "¿Las pantallas LED consumen mucha energía?",
        "answer": "Depende del tamaño, el brillo y el contenido. En la propuesta revisamos la alimentación eléctrica que se necesita."
      }
    ]
  },
  "contact": {
    "title": [
      {
        "text": "Diseñemos tu "
      },
      {
        "text": "pantalla LED",
        "accent": true
      }
    ],
    "subtitle": "Completa el formulario y te contactamos por WhatsApp para revisar medidas, ubicación, distancia de visión y contenido.",
    "badge": "Contacto",
    "panelTitle": [
      {
        "text": "Hablemos de tu \n"
      },
      {
        "text": "proyecto de pantalla",
        "accent": true
      }
    ],
    "panelText": "Platícanos dónde irá la pantalla, el tamaño aproximado y para qué la vas a usar. Con eso te orientamos sobre el tipo que conviene.",
    "methods": [
      {
        "icon": "fa-brands fa-whatsapp",
        "label": "WhatsApp DG Audiosound",
        "detail": "+52 55 3727 0177 — respuesta rápida"
      },
      {
        "icon": "fa-solid fa-envelope",
        "label": "Correo de Atención",
        "detail": "contacto@dgaudiosound.com"
      },
      {
        "icon": "fa-solid fa-location-dot",
        "label": "Área de Cobertura",
        "detail": "Ciudad de México, Estado de México y proyectos comerciales en todo México"
      }
    ],
    "formTitle": "Solicita asesoría para tu pantalla",
    "formDescription": "Completa el formulario y se abrirá WhatsApp con tu mensaje. Cuéntanos medidas aproximadas y si es para interior o exterior.",
    "labels": {
      "cb-name": "Nombre / Contacto *",
      "cb-company": "Tienda / Empresa *",
      "cb-phone": "WhatsApp / Teléfono *",
      "cb-city": "Ciudad *",
      "cb-project": "Tipo de proyecto",
      "cb-message": "Detalles del proyecto"
    },
    "placeholders": {
      "cb-name": "Tu nombre",
      "cb-company": "Nombre de la empresa",
      "cb-phone": "55 0000 0000",
      "cb-city": "Ej. Ciudad de México",
      "cb-message": "Ej. Medidas aproximadas, interior o exterior, distancia del público, tipo de contenido y si ya tienes estructura."
    },
    "selectPlaceholder": "",
    "projectTypes": [
      {
        "value": "Pantalla de interior",
        "label": "Pantalla de interior"
      },
      {
        "value": "Pantalla de exterior",
        "label": "Pantalla de exterior"
      },
      {
        "value": "Sala de juntas",
        "label": "Sala de juntas"
      },
      {
        "value": "Escenario o auditorio",
        "label": "Escenario o auditorio"
      },
      {
        "value": "Video wall",
        "label": "Video wall"
      },
      {
        "value": "Otro",
        "label": "Otro"
      }
    ],
    "required": {
      "cb-name": true,
      "cb-company": true,
      "cb-phone": true,
      "cb-city": true,
      "cb-project": true,
      "cb-message": true
    },
    "submitLabel": "Solicitar Asesoría Técnica",
    "pageHeading": "Pantallas LED"
  }
};
