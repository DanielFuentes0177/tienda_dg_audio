import type { CoursesPageContent } from "@/types/courses.types";

/** Cursos y capacitaciones (aún sin lanzar). Alimenta la página /cursos y la sección de la home. */
export const cursosContent: CoursesPageContent = {
  "path": "/cursos",
  "seo": {
    "title": "Cursos de Audio: Principiante a Avanzado (Próximamente) | DG Audiosound",
    "description": "Próximamente: cursos de audio en CDMX para nivel principiante, intermedio y avanzado. Escríbenos y te avisamos cuando abran.",
    "ogImage": "/assets/Imagenes/aplicaciones/sonidos-y-dj/audio-sonidos-dj-sistema-profesional.webp",
    "ogImageAlt": "Cursos de audio de DG Audiosound"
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
    "kicker": "Cursos de audio",
    "title": [
      {
        "text": "Aprende audio a tu "
      },
      {
        "text": "nivel",
        "accent": true
      }
    ],
    "text": "Estamos preparando cursos de audio para principiantes, nivel intermedio y avanzado, con una agenda para reservar tu cita.",
    "image": {
      "src": "/assets/Imagenes/aplicaciones/sonidos-y-dj/audio-sonidos-dj-sistema-profesional.webp",
      "alt": "Curso de audio profesional",
      "width": 1511,
      "height": 1041
    },
    "ctaLabel": "Quiero que me avisen"
  },
  "courses": {
    "eyebrow": "Próximamente",
    "title": [
      {
        "text": "Tres niveles de "
      },
      {
        "text": "audio",
        "gradient": true
      }
    ],
    "subtitle": "Dinos cuál es el tuyo y te avisamos cuando abra.",
    "items": [
      {
        "icon": "fa-solid fa-volume-high",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/musicos-y-vocalistas/audio-musicos-vocalistas-estudio.webp",
          "alt": "Curso de audio nivel principiante",
          "width": 1511,
          "height": 1041
        },
        "title": "Principiante",
        "text": "Para quien empieza desde cero.",
        "topics": [
          "Conexiones y cableado",
          "Consola básica",
          "Microfonía básica"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible el curso de audio nivel principiante."
      },
      {
        "icon": "fa-solid fa-headphones",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/sonidos-y-dj/audio-sonidos-dj-sistema-profesional.webp",
          "alt": "Curso de audio nivel intermedio",
          "width": 1511,
          "height": 1041
        },
        "title": "Intermedio",
        "text": "Para quien ya conecta y quiere mezclar mejor.",
        "topics": [
          "Ecualización",
          "Mezcla en vivo",
          "Monitoreo"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible el curso de audio nivel intermedio."
      },
      {
        "icon": "fa-solid fa-microphone-lines",
        "image": {
          "src": "/assets/Imagenes/aplicaciones/musicos-y-vocalistas/audio-musicos-vocalistas-grabacion.webp",
          "alt": "Curso de audio nivel avanzado",
          "width": 1619,
          "height": 971
        },
        "title": "Avanzado",
        "text": "Para quien ya opera sistemas y busca afinarlos.",
        "topics": [
          "Procesadores y dinámica",
          "Ajuste de sistema",
          "Acústica del recinto"
        ],
        "badge": "Próximamente",
        "ctaLabel": "Avísame",
        "ctaMessage": "Hola DG Audiosound, avísenme cuando esté disponible el curso de audio nivel avanzado."
      }
    ]
  },
  "booking": {
    "eyebrow": "Agenda en línea",
    "title": "Agenda tu cita",
    "text": "Apartamos como fecha tentativa la segunda semana de enero. Muy pronto podrás reservar tu lugar desde aquí.",
    "steps": [
      {
        "title": "Elige tu nivel",
        "text": "Principiante, intermedio o avanzado."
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
        "question": "¿Qué nivel me conviene?",
        "answer": "Principiante si empiezas desde cero, intermedio si ya conectas y operas lo básico, y avanzado si ya manejas sistemas de sonido. Si tienes dudas, escríbenos."
      },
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
