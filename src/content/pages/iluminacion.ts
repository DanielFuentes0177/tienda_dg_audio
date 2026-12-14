import type { ServicePageContent } from "@/types/service.types";

/** Página /iluminacion ("Pronto"). Al lanzar la solución: quitar `comingSoon` y la etiqueta "Pronto" del menú, la home y /soluciones. */
export const iluminacion: ServicePageContent = {
  "path": "/iluminacion",
  "seo": {
    "title": "Iluminación para Espacios y Escenarios (Pronto) | DG Audiosound",
    "description": "Muy pronto: iluminación ambiental, arquitectónica y de escenario integrada con audio y video en CDMX y México. Escríbenos por WhatsApp y te avisamos.",
    "ogImage": "/assets/Imagenes/aplicaciones/bares-y-antros/pista-antro-sonido-iluminacion.webp",
    "ogImageAlt": "Pista de baile con iluminación de escenario"
  },
  "breadcrumbs": [
    {
      "name": "Inicio",
      "href": "/"
    },
    {
      "name": "Iluminación",
      "href": "/iluminacion"
    }
  ],
  "jsonLd": [],
  "floatMessage": "Hola DG Audiosound, me interesa su solución de iluminación. ¿Me avisan cuando esté disponible?",
  "hero": {
    "kicker": "Soluciones: Iluminación",
    "title": [
      {
        "text": "Muy pronto: "
      },
      {
        "text": "iluminación",
        "accent": true
      },
      {
        "text": " para tus espacios y escenarios."
      }
    ],
    "paragraphs": [
      "Estamos preparando una solución de iluminación ambiental, arquitectónica y de escenario pensada para trabajar junto con tu audio y video."
    ],
    "badges": [],
    "slides": [
      "/assets/Imagenes/aplicaciones/bares-y-antros/pista-antro-sonido-iluminacion.webp"
    ],
    "ctaLabel": "Quiero que me avisen",
    "ctaIcon": "fa-brands fa-whatsapp",
    "ctaMessage": "Hola DG Audiosound, me interesa su solución de iluminación. ¿Me avisan cuando esté disponible?"
  },
  "intro": {
    "eyebrow": "Lo que viene",
    "title": [
      {
        "text": "La luz también construye el "
      },
      {
        "text": "ambiente",
        "accent": true
      }
    ],
    "paragraphs": [
      "La iluminación cambia cómo se vive un espacio: acompaña la música, destaca la arquitectura y prepara una sala para cada momento.",
      "Si ya tienes un proyecto en puerta, escríbenos y te decimos qué podemos revisar desde ahora."
    ],
    "image": {
      "src": "/assets/Imagenes/aplicaciones/bares-y-antros/acceso-recepcion-bar-iluminacion.webp",
      "alt": "Recepción con iluminación decorativa",
      "width": 1602,
      "height": 982
    },
    "benefits": [
      {
        "icon": "fa-solid fa-lightbulb",
        "title": "Ambiental",
        "text": "Luz para crear la atmósfera de cada zona."
      },
      {
        "icon": "fa-solid fa-building",
        "title": "Arquitectónica",
        "text": "Para resaltar muros, accesos y detalles."
      },
      {
        "icon": "fa-solid fa-music",
        "title": "Escenario",
        "text": "Para pistas, foros y eventos."
      },
      {
        "icon": "fa-solid fa-sliders",
        "title": "Control por escenas",
        "text": "Cambiar el ambiente de forma sencilla."
      }
    ]
  },
  "problem": {
    "eyebrow": "La idea",
    "title": "Audio, video e iluminación pensados en conjunto",
    "paragraphs": [
      "Planear la luz junto con el sonido y las pantallas ayuda a prever cableado, energía y control desde el principio."
    ],
    "cards": [
      {
        "icon": "fa-solid fa-lightbulb",
        "title": "Energía y cableado",
        "text": "Previstos antes de cerrar muros y plafones."
      },
      {
        "icon": "fa-solid fa-display",
        "title": "Convivencia con pantallas",
        "text": "Luz que no estorbe la imagen."
      },
      {
        "icon": "fa-solid fa-pen-nib",
        "title": "Operación sencilla",
        "text": "Pensada para quien usa el espacio."
      }
    ]
  },
  "includes": {
    "eyebrow": "Pronto",
    "title": "Líneas que estamos preparando",
    "subtitle": "El alcance final se publicará en esta página.",
    "items": [
      {
        "icon": "fa-solid fa-couch",
        "title": "Iluminación residencial",
        "text": "Salas, cine en casa, terrazas y jardines."
      },
      {
        "icon": "fa-solid fa-store",
        "title": "Negocios",
        "text": "Restaurantes, tiendas y barberías."
      },
      {
        "icon": "fa-solid fa-champagne-glasses",
        "title": "Bares y antros",
        "text": "Ambiente y pista."
      },
      {
        "icon": "fa-solid fa-champagne-glasses",
        "title": "Escenarios y foros",
        "text": "Presentaciones y eventos."
      },
      {
        "icon": "fa-solid fa-building-columns",
        "title": "Fachadas y exterior",
        "text": "Accesos y áreas al aire libre."
      },
      {
        "icon": "fa-solid fa-sliders",
        "title": "Control",
        "text": "Escenas y encendido por zonas."
      }
    ]
  },
  "areas": {
    "eyebrow": "Dónde se aplica",
    "title": "Espacios que se transforman con luz",
    "subtitle": "Algunas ideas de lo que podrás integrar.",
    "items": [
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/bares-y-antros/acceso-recepcion-bar-iluminacion.webp",
          "alt": "Recepción con iluminación decorativa",
          "width": 1602,
          "height": 982
        },
        "label": "Accesos y recepción"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/bares-y-antros/zona-vip-audio-video-iluminacion.webp",
          "alt": "Zona VIP con iluminación ambiental",
          "width": 1602,
          "height": 982
        },
        "label": "Zonas VIP y lounge"
      },
      {
        "image": {
          "src": "/assets/Imagenes/aplicaciones/bares-y-antros/pista-antro-sonido-iluminacion.webp",
          "alt": "Pista de baile con iluminación de escenario",
          "width": 1602,
          "height": 982
        },
        "label": "Pistas y escenarios"
      }
    ]
  },
  "process": {
    "eyebrow": "Mientras tanto",
    "title": "Cómo empezar",
    "subtitle": "Puedes adelantarnos tu proyecto.",
    "steps": [
      {
        "icon": "fa-solid fa-comments",
        "title": "Escríbenos",
        "text": "Cuéntanos qué espacio quieres iluminar.",
        "num": "1"
      },
      {
        "icon": "fa-solid fa-camera",
        "title": "Comparte fotos",
        "text": "Medidas, fotos o planos del lugar.",
        "num": "2"
      },
      {
        "icon": "fa-solid fa-bullhorn",
        "title": "Te avisamos",
        "text": "Te contactamos cuando la solución esté disponible.",
        "num": "3"
      }
    ],
    "quote": "\"Un buen ambiente se escucha, se ve y también se ilumina.\"",
    "ctaLabel": "Quiero que me avisen",
    "ctaMessage": "Hola DG Audiosound, me interesa su solución de iluminación. ¿Me avisan cuando esté disponible?"
  },
  "differentiator": {
    "dark": {
      "eyebrow": "Nuestra forma de trabajar",
      "title": "Un solo proyecto audiovisual",
      "paragraphs": [
        "Hoy ya integramos audio y video. La iluminación será parte del mismo diseño."
      ]
    },
    "gold": {
      "eyebrow": "Adelanta información",
      "title": "Qué conviene tener a la mano",
      "items": [
        "Tipo de espacio",
        "Medidas aproximadas",
        "Fotos o planos",
        "Si está en obra o remodelación",
        "Ambiente que buscas"
      ]
    },
    "brands": {
      "eyebrow": "Marcas y tecnología",
      "title": [
        {
          "text": "Marcas de iluminación "
        },
        {
          "text": "por anunciar",
          "gradient": true
        }
      ],
      "subtitle": "Publicaremos las marcas cuando la solución esté disponible.",
      "names": []
    }
  },
  "faq": {
    "eyebrow": "Preguntas frecuentes",
    "title": "Sobre la solución de iluminación",
    "subtitle": "Lo que podemos decirte por ahora.",
    "items": [
      {
        "question": "¿Ya puedo contratar la iluminación?",
        "answer": "La solución está en preparación. Escríbenos por WhatsApp con tu proyecto y te decimos qué podemos atender desde ahora."
      },
      {
        "question": "¿Se podrá integrar con audio y pantallas?",
        "answer": "Sí, esa es la idea: planear iluminación, sonido y video dentro del mismo proyecto."
      }
    ]
  },
  "contact": {
    "title": [
      {
        "text": "Avísame de la "
      },
      {
        "text": "iluminación",
        "accent": true
      }
    ],
    "subtitle": "Completa el formulario y te contactamos por WhatsApp.",
    "badge": "Contacto",
    "panelTitle": [
      {
        "text": "Cuéntanos tu \n"
      },
      {
        "text": "idea de iluminación",
        "accent": true
      }
    ],
    "panelText": "Platícanos qué espacio quieres iluminar y para cuándo. Con eso te damos seguimiento.",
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
    "formTitle": "Déjanos tus datos",
    "formDescription": "Se abrirá WhatsApp con tu mensaje.",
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
      "cb-message": "Ej. Tipo de espacio, medidas aproximadas y fecha en la que lo necesitas."
    },
    "selectPlaceholder": "",
    "projectTypes": [
      {
        "value": "Residencial",
        "label": "Residencial"
      },
      {
        "value": "Negocio",
        "label": "Negocio"
      },
      {
        "value": "Bar o antro",
        "label": "Bar o antro"
      },
      {
        "value": "Escenario o evento",
        "label": "Escenario o evento"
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
    "pageHeading": "Iluminación"
  },
  "comingSoon": "Pronto: estamos preparando nuestra solución de iluminación"
};
