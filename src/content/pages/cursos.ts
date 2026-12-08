import type { CoursesPageContent } from "@/types/courses.types";

/** Cursos y capacitaciones (aún sin lanzar). Alimenta la página /cursos y la sección de la home. */
export const cursosContent: CoursesPageContent = {
  "path": "/cursos",
  "seo": {
    "title": "Cursos y Capacitaciones de Audio y Video (Próximamente) | DG Audiosound",
    "description": "Próximamente: cursos de audio, video, pantallas LED, podcast e iluminación en CDMX, con agenda de citas en línea. Escríbenos y te avisamos.",
    "ogImage": "/assets/Imagenes/aplicaciones/podcast/audio-video-podcast-estudio.webp",
    "ogImageAlt": "Cursos y capacitaciones de DG Audiosound"
  },
  "breadcrumbs": [
    {
      "name": "Inicio",
      "href": "/"
    },
    {
      "name": "Cursos",
      "href": "/cursos"
    }
  ],
  "jsonLd": [],
  "comingSoon": "Próximamente: primer curso tentativo del 11 al 15 de enero de 2027",
  "hero": {
    "kicker": "Cursos y capacitaciones",
    "title": [
      {
        "text": "Aprende a sacarle provecho a tu "
      },
      {
        "text": "equipo",
        "accent": true
      }
    ],
    "text": "Estamos preparando capacitaciones de audio, video, pantallas e iluminación, con una agenda para reservar tu cita.",
    "image": {
      "src": "/assets/Imagenes/aplicaciones/podcast/audio-video-podcast-estudio.webp",
      "alt": "Capacitación de Podcast y streaming",
      "width": 1511,
      "height": 1041
    },
    "ctaLabel": "Quiero que me avisen"
  },
  "courses": {
    "eyebrow": "Próximamente",
    "title": [
      {
        "text": "Cursos que estamos "
      },
      {
        "text": "preparando",
        "gradient": true
      }
    ],
    "subtitle": "Dinos cuál te interesa y te avisamos cuando abra.",
    "items": [
      {
        "icon": "fa-solid fa-volume-high",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/sonidos-y-dj/audio-sonidos-dj-sistema-profesional.webp",
          "alt": "Capacitación de Audio profesional",
          "width": 1511,
          "height": 1041
        },
        "title": "Audio profesional",
        "text": "Para quien opera el sonido de un negocio, auditorio o recinto.",
        "topics": [
          "Consola y mezcla básica",
          "Microfonía",
          "Audio por zonas"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible la capacitación de Audio profesional."
      },
      {
        "icon": "fa-solid fa-video",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/salas-de-juntas/sala-juntas-hibrida-dg-audiosound.webp",
          "alt": "Capacitación de Video y videoconferencia",
          "width": 1602,
          "height": 982
        },
        "title": "Video y videoconferencia",
        "text": "Para salas de juntas, aulas y espacios híbridos.",
        "topics": [
          "Cámaras",
          "Videollamadas",
          "Distribución de señal"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible la capacitación de Video y videoconferencia."
      },
      {
        "icon": "fa-solid fa-tv",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/retail/aparador-retail-pantallas-video.webp",
          "alt": "Capacitación de Pantallas LED",
          "width": 1602,
          "height": 982
        },
        "title": "Pantallas LED",
        "text": "Para administrar la pantalla y su contenido en el día a día.",
        "topics": [
          "Encendido y control",
          "Carga de contenido",
          "Cuidados básicos"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible la capacitación de Pantallas LED."
      },
      {
        "icon": "fa-solid fa-headphones",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/sonidos-y-dj/audio-sonidos-dj-eventos.webp",
          "alt": "Capacitación de Eventos y DJ",
          "width": 1619,
          "height": 971
        },
        "title": "Eventos y DJ",
        "text": "Para montar y operar sistemas en vivo con seguridad.",
        "topics": [
          "Conexiones",
          "Monitoreo",
          "Montaje de sistema"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible la capacitación de Eventos y DJ."
      },
      {
        "icon": "fa-solid fa-microphone-lines",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/podcast/audio-video-podcast-estudio.webp",
          "alt": "Capacitación de Podcast y streaming",
          "width": 1511,
          "height": 1041
        },
        "title": "Podcast y streaming",
        "text": "Para grabar y transmitir con buen sonido e imagen.",
        "topics": [
          "Microfonía",
          "Grabación",
          "Transmisión en vivo"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible la capacitación de Podcast y streaming."
      },
      {
        "icon": "fa-solid fa-lightbulb",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/bares-y-antros/pista-antro-sonido-iluminacion.webp",
          "alt": "Capacitación de Iluminación",
          "width": 1602,
          "height": 982
        },
        "title": "Iluminación",
        "text": "Para crear ambientes y operar escenas de luz.",
        "topics": [
          "Escenas",
          "Control básico",
          "Escenarios"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible la capacitación de Iluminación."
      }
    ]
  },
  "booking": {
    "eyebrow": "Agenda en línea",
    "title": "Agenda tu cita",
    "text": "Apartamos como fecha tentativa la segunda semana de enero. Muy pronto podrás reservar tu lugar desde aquí.",
    "steps": [
      {
        "title": "Elige tu curso",
        "text": "El tema que necesitas tú o tu equipo."
      },
      {
        "title": "Escoge día y horario",
        "text": "Según la disponibilidad publicada."
      },
      {
        "title": "Recibe confirmación",
        "text": "Con los datos de tu cita."
      }
    ],
    "calendar": {
      "year": 2027,
      "month": 1,
      "monthLabel": "Enero 2027",
      "weekdays": ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      "from": 11,
      "to": 15,
      "legend": "Fecha tentativa",
      "summary": "Curso: del 11 al 15 de enero de 2027 (fecha tentativa)",
      "note": "La fecha puede cambiar. La reservación en línea estará disponible próximamente."
    },
    "ctaLabel": "Avísame por WhatsApp"
  },
  "faq": {
    "title": "Preguntas frecuentes",
    "items": [
      {
        "question": "¿Ya puedo agendar una cita?",
        "answer": "Todavía no. La agenda en línea está en preparación. La fecha tentativa del curso es del 11 al 15 de enero de 2027; escríbenos por WhatsApp y te avisamos."
      },
      {
        "question": "¿Cuánto cuestan y cuánto duran?",
        "answer": "Publicaremos precios, duración y modalidad cuando abran los cursos."
      },
      {
        "question": "¿Habrá capacitación para equipos de trabajo?",
        "answer": "Cuéntanos cuántas personas son y qué equipo usan para tomarlo en cuenta."
      }
    ]
  },
  "ctaMessage": "Hola DG Audiosound, me interesa el curso con fecha tentativa del 11 al 15 de enero. Avísenme cuando se pueda agendar."
};
