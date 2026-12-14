import type { ServicePageContent } from "@/types/service.types";
import { HUB_NAME, HUB_PATH, card, photo, screenPage } from "./shared";
import { LCD_VS_LED, PROJECTION_TABLE, SIGNAGE_TABLE, SIGNAL_TABLE, SIZE_TABLE } from "./tables";

const lcd = screenPage({
  path: "/pantallas-lcd-profesionales",
  name: "Pantallas LCD profesionales",
  seo: {
    title: "Pantallas LCD Profesionales y Video Walls en CDMX | DG Audiosound",
    description: "Displays profesionales y video walls LCD para negocios, empresas y salas en CDMX y México. Asesoría, instalación y control. Cotiza por WhatsApp.",
    image: photo("cafeterias/pantallas-menu-cafeteria-dg-audiosound", "Pantallas de menú en una cafetería"),
  },
  quote: "pantallas LCD profesionales o un video wall",
  hero: {
    lead: "Venta e instalación de ", accent: "pantallas LCD profesionales", tail: " y video walls.",
    paragraphs: ["Displays pensados para operar muchas horas en negocios, oficinas, salas de control y espacios de atención."],
    ctaLabel: "Cotizar mis Pantallas",
  },
  intro: {
    eyebrow: "Displays profesionales", lead: "No es lo mismo que ", accent: "un televisor de casa",
    paragraphs: ["Un display profesional está diseñado para uso continuo, admite montaje horizontal o vertical y se puede controlar de forma centralizada, según el modelo.", "Revisamos horas de uso, luz del lugar y contenido antes de proponer tamaño y cantidad.", "Si buscas pantallas para negocio en CDMX, te ayudamos a decidir entre una pantalla comercial, un menú digital o un video wall LCD según el espacio y las horas de uso."],
    image: photo("oficinas-corporativas/senalizacion-digital-oficinas-corporativas-dg-audiosound", "Display en la recepción de una oficina"),
    benefits: [
      card("fa-clock", "Uso continuo", "Equipos acordes a las horas que van a estar encendidos."),
      card("fa-desktop", "Video walls", "Varios monitores como una sola imagen o con fuentes distintas."),
      card("fa-ruler-combined", "Varios tamaños", "Desde una pantalla de menú hasta un muro completo."),
      card("fa-sliders", "Control sencillo", "Encendido, fuentes y contenido sin complicaciones."),
    ],
  },
  extra: {
    eyebrow: "Pantallas para negocio", title: "¿Qué pantalla LCD conviene a tu negocio?", subtitle: "Los usos más comunes de las pantallas profesionales y lo que hay que cuidar en cada uno.",
    items: [
      card("fa-utensils", "Menú digital para restaurantes", "Pantallas horizontales o verticales sobre la barra para cambiar precios y platillos sin imprimir."),
      card("fa-store", "Pantallas publicitarias", "Para aparadores y puntos de venta, con promociones en video visibles para quien pasa."),
      card("fa-users", "Pantallas para oficinas", "Presentaciones, indicadores y avisos en salas de juntas, recepciones y comedores."),
      card("fa-desktop", "Video wall para monitoreo", "Varias fuentes a la vez en salas de control, lobbies y centros de operación."),
    ],
  },
  tables: [SIZE_TABLE, LCD_VS_LED],
  dark: "En un video wall o en varios menús digitales, la pantalla es solo una parte: resolvemos también de dónde sale el contenido, cómo llega a cada monitor y quién lo controla.",
  problem: {
    eyebrow: "Antes de comprar", title: "Elegir solo por pulgadas sale caro",
    paragraphs: ["Las horas de uso, el brillo, la orientación y las entradas de video cambian qué equipo conviene. En un video wall también importa el ancho del marco entre monitores."],
    cards: [
      card("fa-clock", "Horas de operación", "No es igual una sala de juntas que un local abierto todo el día."),
      card("fa-sun", "Brillo", "La luz del lugar define cuánto se necesita."),
      card("fa-screwdriver-wrench", "Montaje", "Muro, soporte, ventilación y acceso para servicio."),
    ],
  },
  includes: {
    eyebrow: "Qué instalamos", title: "Opciones según tu proyecto", subtitle: "Te orientamos sobre el formato que conviene.",
    items: [
      card("fa-tv", "Displays profesionales", "Para recepciones, salas, aulas y puntos de atención."),
      card("fa-desktop", "Video walls LCD", "Composiciones de gran formato con varios monitores."),
      card("fa-utensils", "Pantallas de menú", "Para cafeterías, restaurantes y barras."),
      card("fa-store", "Pantallas comerciales", "Promociones y comunicación en punto de venta."),
      card("fa-screwdriver-wrench", "Soportes e instalación", "Montaje, cableado y orden de equipos."),
      card("fa-diagram-project", "Control y señal", "Procesamiento y distribución de fuentes."),
    ],
  },
  areas: {
    title: "Aplicaciones", subtitle: "Informar, vender o presentar.",
    items: [
      { image: photo("cafeterias/pantallas-menu-cafeteria-dg-audiosound", "Menú digital en cafetería"), label: "Menús digitales" },
      { image: photo("retail/sala-espera-retail-audio-video", "Pantalla en sala de espera"), label: "Salas de espera" },
      { image: photo("salas-de-juntas/sala-directiva-audio-video-dg-audiosound", "Display en sala directiva"), label: "Salas directivas" },
      { image: photo("retail/showroom-retail-audio-video", "Pantalla en showroom"), label: "Showrooms" },
    ],
  },
  checks: ["Horas de uso diarias", "Luz del lugar", "Orientación horizontal o vertical", "Distancia de visión", "Fuentes de video", "Muro, soporte y energía"],
  faq: [
    { question: "¿Puedo usar un televisor normal?", answer: "En algunos casos sí, pero para uso de muchas horas, montaje vertical o control central suele convenir un display profesional. Lo revisamos contigo." },
    { question: "¿En qué se diferencia un video wall LCD de una pantalla LED?", answer: "El video wall LCD une varios monitores y se ven líneas entre ellos; la pantalla LED modular forma una sola imagen sin marcos." },
    { question: "¿Cuánto cuesta?", answer: "Depende del tamaño, la cantidad, las horas de uso y la instalación. Con medidas y fotos preparamos una propuesta por escrito." },
    { question: "¿Instalan pantallas publicitarias para negocios?", answer: "Sí. Instalamos pantallas para publicidad en tiendas, restaurantes, gimnasios y locales, con soporte, cableado y el medio para cargar tu contenido." },
    { question: "¿De qué tamaño puede ser un video wall?", answer: "Se arma con varios monitores, por ejemplo 2x2 o 3x3. El tamaño se define por el muro, la distancia de visión y el presupuesto." },
    { question: "¿Instalan en CDMX y Estado de México?", answer: "Sí, y evaluamos proyectos en el resto del país." },
  ],
  projectTypes: ["Display profesional", "Video wall LCD", "Menú digital"],
});

const interactivas = screenPage({
  path: "/pantallas-interactivas",
  name: "Pantallas interactivas",
  seo: {
    title: "Pantallas Interactivas para Aulas y Salas en CDMX | DG Audiosound",
    description: "Pantallas interactivas táctiles para colaboración y educación en CDMX y México: asesoría, instalación, audio, cámara y capacitación. Cotiza por WhatsApp.",
    image: photo("educacion/pantallas-inteligentes-sharp-nec-aulas-dg-audiosound", "Pantalla interactiva en un aula"),
  },
  quote: "pantallas interactivas",
  hero: {
    lead: "", accent: "Pantallas interactivas", tail: " para colaborar y enseñar.",
    paragraphs: ["Escribe, anota y comparte sobre la pantalla en aulas, salas de juntas y centros de capacitación."],
    ctaLabel: "Cotizar mi Pantalla",
  },
  intro: {
    eyebrow: "Colaboración y educación", lead: "Una pantalla que ", accent: "también es pizarrón",
    paragraphs: ["Permite escribir con el dedo o lápiz, mostrar contenido y compartirlo con quienes están presentes o conectados a distancia.", "La integramos con cámara, micrófonos y bocinas para que las clases y reuniones híbridas se entiendan bien.", "También se conocen como pizarrones digitales o pantallas táctiles para aulas: reemplazan al pizarrón y al proyector en un solo equipo."],
    image: photo("educacion/aulas-interactivas-audio-video-dg-audiosound", "Clase con pantalla táctil"),
    benefits: [
      card("fa-pen-nib", "Táctil", "Anota y mueve contenido directamente."),
      card("fa-users", "Colaborativa", "Varias personas participan en la misma sesión."),
      card("fa-video", "Híbrida", "Funciona con videollamadas y participantes remotos."),
      card("fa-graduation-cap", "Con capacitación", "Tu equipo aprende a usarla desde el primer día."),
    ],
  },
  extra: {
    eyebrow: "Pizarrón digital interactivo", title: "Para qué sirve una pantalla interactiva", subtitle: "Una sola superficie para explicar, anotar y compartir.",
    items: [
      card("fa-graduation-cap", "Escuelas y universidades", "Pizarrón digital para escribir, proyectar videos y guardar la clase."),
      card("fa-users", "Salas de juntas", "Lluvia de ideas y anotaciones sobre documentos en la misma pantalla."),
      card("fa-video", "Clases y juntas híbridas", "Quien está a distancia ve lo que se escribe mientras participa."),
      card("fa-building", "Centros de capacitación", "Cursos internos con contenido interactivo y menos equipo que conectar."),
    ],
  },
  tables: [SIZE_TABLE],
  dark: "Una pantalla interactiva rinde cuando la sala se escucha y conectarse es fácil; por eso revisamos cámara, micrófonos, bocinas y conexiones junto con la pantalla.",
  problem: {
    eyebrow: "Antes de comprar", title: "La pantalla sola no resuelve la clase ni la junta",
    paragraphs: ["Si la sala no escucha bien, la cámara no encuadra o conectar una laptop toma diez minutos, el equipo termina sin usarse."],
    cards: [
      card("fa-volume-high", "Audio", "Que se escuche al fondo y del otro lado de la llamada."),
      card("fa-network-wired", "Conexión", "Compartir pantalla sin buscar adaptadores."),
      card("fa-ruler-combined", "Altura y tamaño", "Cómodo para escribir y visible para todos."),
    ],
  },
  includes: {
    eyebrow: "Qué instalamos", title: "Una sala lista para usarse", subtitle: "Según el espacio y las plataformas que ya usas.",
    items: [
      card("fa-pen-nib", "Pantalla interactiva", "Tamaño adecuado al aula o sala."),
      card("fa-screwdriver-wrench", "Soporte o base móvil", "Fija en muro o con ruedas para moverla."),
      card("fa-video", "Cámara", "Para clases y reuniones a distancia."),
      card("fa-microphone", "Micrófonos y bocinas", "Voz clara dentro y fuera de la sala."),
      card("fa-network-wired", "Conectividad", "Compartir desde laptop o celular."),
      card("fa-graduation-cap", "Capacitación", "Uso diario y cuidados."),
    ],
  },
  areas: {
    title: "Aplicaciones", subtitle: "Donde se explica, se discute y se decide.",
    items: [
      { image: photo("educacion/aulas-interactivas-audio-video-dg-audiosound", "Aula interactiva"), label: "Aulas" },
      { image: photo("salas-de-juntas/huddle-room-corporativo-dg-audiosound", "Sala pequeña de reuniones"), label: "Salas pequeñas" },
      { image: photo("salas-de-juntas/sala-directiva-audio-video-dg-audiosound", "Sala directiva"), label: "Salas de juntas" },
      { image: photo("educacion/pantallas-inteligentes-sharp-nec-aulas-dg-audiosound", "Sala de capacitación"), label: "Capacitación" },
    ],
  },
  checks: ["Número de participantes", "Plataforma de videollamada", "Audio de la sala", "Muro o base móvil", "Red y conexiones", "Quién la va a operar"],
  faq: [
    { question: "¿Funciona con Teams, Zoom o Meet?", answer: "Depende del equipo y de cómo se conecte. Dinos qué plataforma usas y lo confirmamos antes de proponer." },
    { question: "¿Se puede mover entre salas?", answer: "Sí, con una base móvil, cuidando el acceso, el piso y la energía en cada sala." },
    { question: "¿Dan capacitación?", answer: "Sí, incluimos una explicación de uso para tu equipo al entregar." },
    { question: "¿Es lo mismo que un pizarrón electrónico?", answer: "Son nombres para la misma idea. La pantalla interactiva actual tiene imagen propia, así que no necesita proyector." },
    { question: "¿Qué tamaño conviene para un salón de clases?", answer: "Depende de la distancia al alumno más lejano y del detalle del contenido. Con las medidas del salón te recomendamos el tamaño." },
    { question: "¿Sustituye al proyector?", answer: "En aulas y salas pequeñas o medianas suele hacerlo. Para espacios muy grandes puede convenir proyección o pantalla LED." },
  ],
  projectTypes: ["Aula", "Sala de juntas", "Centro de capacitación"],
});

const proyeccion = screenPage({
  path: "/sistemas-de-proyeccion",
  name: "Sistemas de proyección",
  seo: {
    title: "Proyectores y Sistemas de Proyección en CDMX | DG Audiosound",
    description: "Sistemas de proyección residencial y profesional en CDMX y México: proyector, superficie, instalación y audio. Cotiza por WhatsApp.",
    image: photo("cine-en-casa/sala-cine-en-casa-proyector-4k-dg-audiosound", "Proyección en sala de cine en casa"),
  },
  quote: "un sistema de proyección",
  hero: {
    lead: "", accent: "Sistemas de proyección", tail: " para casa y para espacios profesionales.",
    paragraphs: ["Elegimos proyector, superficie y ubicación para que la imagen se vea bien en tu espacio real."],
    ctaLabel: "Cotizar mi Proyección",
  },
  intro: {
    eyebrow: "Imagen de gran formato", lead: "El proyector es ", accent: "solo la mitad",
    paragraphs: ["La superficie, la luz ambiental y la distancia de tiro definen el resultado tanto como el proyector.", "Calculamos el tamaño de imagen, el lugar del equipo y el recorrido del cableado antes de instalar.", "Instalamos proyectores para cine en casa, salas de juntas, aulas, auditorios, iglesias y salones, junto con su pantalla de proyección."],
    image: photo("terraza-y-jardin/proyector-terraza-jardin-dg-audiosound", "Proyección en una terraza"),
    benefits: [
      card("fa-house-user", "Residencial", "Cine en casa, sala y terraza."),
      card("fa-building", "Profesional", "Auditorios, aulas, salas y centros de culto."),
      card("fa-display", "Superficies", "Pantallas fijas o enrollables según el uso."),
      card("fa-volume-high", "Con audio", "Imagen y sonido en un mismo proyecto."),
    ],
  },
  extra: {
    eyebrow: "Proyectores y pantallas", title: "El proyector adecuado para cada espacio", subtitle: "Cada lugar pide luminosidad, lente y superficie distintos.",
    items: [
      card("fa-house-user", "Proyector para cine en casa", "Prioriza contraste y color en un cuarto con luz controlada."),
      card("fa-users", "Proyector para sala de juntas", "Texto legible con las luces encendidas y conexión sencilla."),
      card("fa-church", "Proyector para iglesia o auditorio", "Mayor luminosidad y lentes para distancias largas."),
      card("fa-sun", "Proyección en terraza o jardín", "Para uso nocturno, cuidando clima, polvo y almacenamiento."),
    ],
  },
  tables: [PROJECTION_TABLE],
  dark: "Proyector, superficie, sonido y cableado se diseñan juntos, para que encender la sala no requiera varios controles ni adaptadores.",
  problem: {
    eyebrow: "Antes de comprar", title: "Una imagen lavada casi siempre es de diseño",
    paragraphs: ["Demasiada luz en el cuarto, una superficie inadecuada o el proyector mal ubicado apagan la imagen aunque el equipo sea bueno."],
    cards: [
      card("fa-sun", "Luz ambiental", "Define la luminosidad que se necesita."),
      card("fa-ruler-combined", "Distancia de tiro", "Determina el lente y dónde puede ir el equipo."),
      card("fa-display", "Superficie", "Tamaño, formato y tipo de tela."),
    ],
  },
  includes: {
    eyebrow: "Qué instalamos", title: "El sistema completo", subtitle: "Para verse bien y usarse fácil.",
    items: [
      card("fa-film", "Proyector", "Según tamaño de imagen, luz y uso."),
      card("fa-display", "Superficie de proyección", "Fija, motorizada o tensada."),
      card("fa-screwdriver-wrench", "Soporte o elevador", "Montaje firme y discreto."),
      card("fa-diagram-project", "Señal", "Cableado y distribución desde tus fuentes."),
      card("fa-volume-high", "Audio", "Sonido acorde al tamaño del espacio."),
      card("fa-sliders", "Control", "Encendido de todo de forma sencilla."),
    ],
  },
  areas: {
    title: "Aplicaciones", subtitle: "Del cine en casa al auditorio.",
    items: [
      { image: photo("cine-en-casa/sala-cine-en-casa-proyector-4k-dg-audiosound", "Cine en casa"), label: "Cine en casa" },
      { image: photo("terraza-y-jardin/proyector-terraza-jardin-dg-audiosound", "Proyección en terraza"), label: "Terrazas y jardines" },
      { image: photo("auditorios-corporativos/sala-magna-corporativa-dg-audiosound", "Proyección en auditorio"), label: "Auditorios" },
      { image: photo("gobierno/salas-prensa-gobierno-audio-video-dg-audiosound", "Sala de prensa"), label: "Salas institucionales" },
    ],
  },
  checks: ["Luz del espacio", "Tamaño de imagen deseado", "Distancia disponible", "Superficie o muro", "Audio", "Ruido y ventilación del equipo"],
  faq: [
    { question: "¿Proyector o pantalla LED?", answer: "La proyección funciona muy bien con luz controlada. Con mucha luz o en exterior de día suele convenir una pantalla LED." },
    { question: "¿Puedo proyectar sobre la pared?", answer: "Se puede, pero una superficie de proyección suele dar mejor uniformidad, contraste y color." },
    { question: "¿Cuánto cuesta?", answer: "Depende del tamaño de imagen, el proyector, la superficie y la instalación. Con medidas y fotos preparamos una propuesta." },
    { question: "¿Qué luminosidad necesito?", answer: "Depende del tamaño de imagen y de la luz del lugar: a más luz y más tamaño, más lúmenes. Lo calculamos con las medidas y fotos." },
    { question: "¿Instalan pantalla para proyector?", answer: "Sí: fijas, enrollables manuales o motorizadas, según el espacio." },
    { question: "¿Qué es el tiro corto?", answer: "Un lente que logra imagen grande desde muy cerca. Sirve en espacios pequeños o para evitar sombras." },
  ],
  projectTypes: ["Residencial", "Profesional", "Superficie de proyección"],
});

const distribucion = screenPage({
  path: "/distribucion-y-control-av",
  name: "Distribución y control",
  seo: {
    title: "Distribución de Video, AV over IP y Control en CDMX | DG Audiosound",
    description: "AV over IP, extensores, matrices y procesamiento de video en CDMX y México: lleva cualquier fuente a cualquier pantalla. Cotiza por WhatsApp.",
    image: photo("bares-y-antros/control-por-zonas-bar-antro", "Control por zonas desde una pantalla táctil"),
  },
  quote: "un sistema de distribución y control de video",
  hero: {
    lead: "", accent: "Distribución y control", tail: " de video para todas tus pantallas.",
    paragraphs: ["AV over IP, extensión y procesamiento para enviar cualquier fuente a cualquier pantalla y controlarlo sin complicaciones."],
    ctaLabel: "Cotizar mi Sistema",
  },
  intro: {
    eyebrow: "Señal y control", lead: "Lo que no se ve ", accent: "es lo que hace que funcione",
    paragraphs: ["Cuando hay varias pantallas, fuentes o salas, se necesita un sistema que lleve la señal sin cortes y permita elegir qué se ve en cada lugar.", "Dimensionamos distancias, resolución, red y control antes de proponer equipos.", "Es lo que necesitas cuando quieres ver el mismo partido en varias pantallas de un bar, o una fuente distinta en cada sala."],
    image: photo("bares-y-antros/eventos-deportivos-mundial-bares-antros", "Varias pantallas en un bar durante un partido"),
    benefits: [
      card("fa-network-wired", "AV over IP", "Video sobre red para crecer pantalla por pantalla."),
      card("fa-share-nodes", "Extensión", "Señal a distancias que un cable HDMI normal no alcanza."),
      card("fa-diagram-project", "Procesamiento", "Escalado, matrices y composiciones."),
      card("fa-sliders", "Control central", "Cambia fuentes y zonas desde un solo punto."),
    ],
  },
  extra: {
    eyebrow: "Video en varias pantallas", title: "Cómo llevar la señal a tus pantallas", subtitle: "La opción depende de cuántas fuentes y pantallas hay y qué tan lejos están.",
    items: [
      card("fa-share-nodes", "Extensor HDMI", "Lleva una fuente a una pantalla lejana por cable de red o fibra."),
      card("fa-desktop", "Matriz de video", "Elige qué fuente se ve en cada pantalla desde un solo equipo."),
      card("fa-network-wired", "AV over IP", "Distribuye video por red y permite agregar pantallas después."),
      card("fa-sliders", "Sistema de control", "Un panel o tablet para encender, cambiar fuentes y ajustar volumen."),
    ],
  },
  tables: [SIGNAL_TABLE],
  dark: "Ordenamos fuentes, cableado, red y control para que cambiar lo que se ve en cada pantalla lo pueda hacer cualquier persona del equipo.",
  problem: {
    eyebrow: "Antes de cablear", title: "Los cables improvisados fallan cuando más se usan",
    paragraphs: ["Adaptadores encadenados, cables demasiado largos y varios controles remotos provocan cortes y confusión en la operación diaria."],
    cards: [
      card("fa-share-nodes", "Distancias", "Define si basta un cable, un extensor o la red."),
      card("fa-network-wired", "Red", "AV over IP necesita una red preparada para ese tráfico."),
      card("fa-users", "Operación", "Que cualquier persona del equipo pueda usarlo."),
    ],
  },
  includes: {
    eyebrow: "Qué instalamos", title: "Componentes del sistema", subtitle: "Solo lo que tu proyecto necesita.",
    items: [
      card("fa-network-wired", "AV over IP", "Transmisores y receptores sobre red."),
      card("fa-share-nodes", "Extensores", "HDMI y otras señales a larga distancia."),
      card("fa-desktop", "Matrices y selectores", "Varias fuentes hacia varias pantallas."),
      card("fa-diagram-project", "Procesadores", "Escalado y composiciones en pantalla."),
      card("fa-sliders", "Control", "Botoneras, paneles táctiles o control desde tablet."),
      card("fa-screwdriver-wrench", "Cableado y rack", "Ordenado y etiquetado para dar servicio."),
    ],
  },
  areas: {
    title: "Aplicaciones", subtitle: "Cuando hay más de una pantalla o más de una fuente.",
    items: [
      { image: photo("bares-y-antros/eventos-deportivos-mundial-bares-antros", "Bar con varias pantallas"), label: "Bares y restaurantes" },
      { image: photo("salas-de-juntas/sala-directiva-audio-video-dg-audiosound", "Sala de juntas"), label: "Salas de juntas" },
      { image: photo("auditorios-corporativos/sala-magna-corporativa-dg-audiosound", "Auditorio"), label: "Auditorios" },
      { image: photo("streamers/audio-video-streamers-captura", "Equipo de captura y señal"), label: "Producción y streaming" },
    ],
  },
  checks: ["Cantidad de fuentes y pantallas", "Distancias de cableado", "Resolución requerida", "Estado de la red", "Forma de control", "Crecimiento a futuro"],
  faq: [
    { question: "¿Qué es AV over IP?", answer: "Es enviar audio y video por una red de datos, con un transmisor en la fuente y un receptor en la pantalla. Facilita crecer sin recablear todo." },
    { question: "¿Puedo usar mi red actual?", answer: "Depende del switch y del tráfico que ya tenga. Lo revisamos; a veces conviene una red dedicada." },
    { question: "¿Pueden ordenar una instalación existente?", answer: "Sí, revisamos equipos y cableado y proponemos qué conservar y qué cambiar." },
    { question: "¿Cómo pongo el mismo contenido en varias pantallas?", answer: "Con un distribuidor, una matriz o AV over IP, según la cantidad de pantallas y las distancias." },
    { question: "¿Hasta qué distancia llega un cable HDMI?", answer: "Un cable normal pierde señal en tramos largos. Para varios metros conviene un extensor, fibra o red." },
    { question: "¿Se puede controlar desde una tablet?", answer: "Sí, con un sistema de control compatible con tus equipos." },
  ],
  projectTypes: ["AV over IP", "Extensión de señal", "Control de salas"],
});

const senalizacion = screenPage({
  path: "/senalizacion-digital",
  name: "Señalización digital",
  seo: {
    title: "Señalización Digital en CDMX: Players, CMS y Pantallas | DG Audiosound",
    description: "Señalización digital para una o varias sucursales en CDMX y México: reproductores, administración de contenido, pantallas e instalación. Cotiza por WhatsApp.",
    image: photo("oficinas-corporativas/senalizacion-digital-oficinas-corporativas-dg-audiosound", "Pantalla de señalización en una oficina"),
  },
  quote: "un sistema de señalización digital",
  hero: {
    lead: "", accent: "Señalización digital", tail: " para comunicar en una o varias sedes.",
    paragraphs: ["Reproductores, administración de contenido y pantallas para mostrar promociones, menús y avisos sin memorias USB."],
    ctaLabel: "Cotizar mi Señalización",
  },
  intro: {
    eyebrow: "Contenido que se actualiza", lead: "Cambia lo que se ve ", accent: "sin ir a cada pantalla",
    paragraphs: ["Con un reproductor y un sistema de administración (CMS) puedes programar contenido por horario, pantalla o sucursal.", "Te ayudamos a elegir los equipos y la forma de administrarlos según quién va a publicar.", "También conocida como cartelería digital, sirve para pantallas publicitarias, menús digitales y avisos internos."],
    image: photo("cafeterias/pantallas-menu-cafeteria-dg-audiosound", "Menús digitales programables"),
    benefits: [
      card("fa-clapperboard", "Players", "Reproductores dedicados, más estables que una computadora improvisada."),
      card("fa-pencil-ruler", "CMS", "Publica y programa contenido desde un solo lugar."),
      card("fa-clock", "Por horario", "Desayuno, comida, promociones de temporada."),
      card("fa-building", "Multisede", "La misma operación para varias sucursales."),
    ],
  },
  extra: {
    eyebrow: "Cartelería digital", title: "Pantallas para publicidad y comunicación", subtitle: "Contenido que cambia según el día, la hora o la sucursal.",
    items: [
      card("fa-utensils", "Menú digital", "Actualiza precios y productos en minutos."),
      card("fa-bullhorn", "Publicidad en punto de venta", "Promociones en video junto al producto y en aparadores."),
      card("fa-building", "Comunicación interna", "Avisos, logros e indicadores para colaboradores."),
      card("fa-location-dot", "Orientación a visitantes", "Horarios, turnos y mapas en lobbies y salas de espera."),
    ],
  },
  tables: [SIGNAGE_TABLE],
  dark: "Además del reproductor y la pantalla, revisamos la conexión de cada sede y cómo va a publicar tu equipo, para que el contenido no se quede atrasado.",
  problem: {
    eyebrow: "Antes de empezar", title: "La pantalla con la promoción vieja no vende",
    paragraphs: ["Cuando actualizar depende de llevar una memoria a cada sucursal, el contenido se queda atrasado. El sistema debe ser fácil para quien publica."],
    cards: [
      card("fa-users", "Quién publica", "Define permisos y la facilidad que necesita."),
      card("fa-network-wired", "Conectividad", "Cómo se conecta cada sede."),
      card("fa-tv", "Pantallas", "Horas de uso y orientación."),
    ],
  },
  includes: {
    eyebrow: "Qué instalamos", title: "Todo para operar", subtitle: "Desde una pantalla hasta varias sucursales.",
    items: [
      card("fa-clapperboard", "Reproductores", "Uno por pantalla o zona, según el proyecto."),
      card("fa-pencil-ruler", "Administración de contenido", "Programación de listas, horarios y sedes."),
      card("fa-tv", "Pantallas", "Displays o LED acordes al lugar."),
      card("fa-network-wired", "Red", "Conexión de cada reproductor."),
      card("fa-screwdriver-wrench", "Instalación", "Montaje, cableado y puesta en marcha."),
      card("fa-graduation-cap", "Capacitación", "Cómo subir y programar contenido."),
    ],
  },
  areas: {
    title: "Aplicaciones", subtitle: "Vender, informar y orientar.",
    items: [
      { image: photo("retail/retail-promociones-temporada-alta-pantallas", "Promociones en tienda"), label: "Retail" },
      { image: photo("cafeterias/pantallas-menu-cafeteria-dg-audiosound", "Menú en cafetería"), label: "Alimentos y bebidas" },
      { image: photo("oficinas-corporativas/senalizacion-digital-oficinas-corporativas-dg-audiosound", "Avisos en oficina"), label: "Corporativo" },
      { image: photo("retail/sala-espera-retail-audio-video", "Sala de espera"), label: "Salas de espera" },
    ],
  },
  checks: ["Cuántas pantallas y sedes", "Quién publica el contenido", "Frecuencia de cambios", "Internet en cada sede", "Horas de operación", "Soporte y mantenimiento"],
  faq: [
    { question: "¿Necesito una computadora por pantalla?", answer: "No necesariamente. Un reproductor de señalización digital hace ese trabajo en un equipo pequeño." },
    { question: "¿Puedo administrar varias sucursales?", answer: "Sí, con un sistema de administración adecuado y conexión en cada sede." },
    { question: "¿Hay pagos mensuales?", answer: "Depende del sistema de administración que se elija. Lo indicamos en la propuesta antes de que decidas." },
    { question: "¿Qué diferencia hay entre una TV con USB y señalización digital?", answer: "Con USB hay que ir a cada pantalla a cambiar archivos. Con señalización digital programas el contenido y, si hay conexión, lo publicas a distancia." },
    { question: "¿Qué contenido puedo mostrar?", answer: "Imágenes, videos, menús, avisos y listas programadas, según el sistema que se elija." },
    { question: "¿Ustedes diseñan el contenido?", answer: "Instalamos y configuramos el sistema. Si necesitas diseño de contenido, coméntalo para revisar el alcance." },
  ],
  projectTypes: ["Una sucursal", "Varias sucursales", "Menú digital"],
});

/** Las seis páginas especializadas, en el orden de la estructura. La 01 es /pantallas-led. */
const LANDINGS = [
  { href: "/pantallas-led", title: "Pantallas LED", desc: "Muros de luz sin marcos, del tamaño que pida el espacio: aparadores, escenarios, fachadas y auditorios.", tags: ["Interior", "Exterior"], image: photo("retail/aparador-retail-pantallas-video", "Aparador con pantallas") },
  { href: lcd.path, title: "LCD profesionales", desc: "Displays de uso continuo y video walls para menús, recepciones, salas y centros de monitoreo.", tags: ["Displays", "Video walls LCD"], image: photo("cafeterias/pantallas-menu-cafeteria-dg-audiosound", "Pantallas de menú") },
  { href: interactivas.path, title: "Pantallas interactivas", desc: "El pizarrón que también es pantalla: escribe, anota y comparte con quien está en la sala o a distancia.", tags: ["Colaboración", "Educación"], image: photo("educacion/aulas-interactivas-audio-video-dg-audiosound", "Aula con pantalla táctil") },
  { href: proyeccion.path, title: "Sistemas de proyección", desc: "Imágenes enormes para cine en casa, auditorios, aulas e iglesias, con la superficie correcta.", tags: ["Residencial", "Profesional", "Superficies"], image: photo("cine-en-casa/sala-cine-en-casa-proyector-4k-dg-audiosound", "Proyección en sala") },
  { href: distribucion.path, title: "Distribución y control", desc: "Cualquier fuente en cualquier pantalla, controlado desde un solo lugar.", tags: ["AV over IP", "Extensión", "Procesamiento"], image: photo("bares-y-antros/control-por-zonas-bar-antro", "Panel de control") },
  { href: senalizacion.path, title: "Señalización digital", desc: "Publica promociones, menús y avisos en una o muchas sucursales sin memorias USB.", tags: ["Players", "CMS", "Multisede"], image: photo("oficinas-corporativas/senalizacion-digital-oficinas-corporativas-dg-audiosound", "Pantalla informativa") },
];

const hub = screenPage({
  path: HUB_PATH,
  name: HUB_NAME,
  seo: {
    title: "Pantallas y Visualización Profesional en CDMX | DG Audiosound",
    description: "Pantallas LED, displays LCD, pantallas interactivas, proyección, distribución de video y señalización digital en CDMX y México. Cotiza por WhatsApp.",
    image: photo("retail/retail-promociones-temporada-alta-pantallas", "Tienda con pantallas de gran formato"),
  },
  quote: "una solución de pantallas y visualización",
  hero: {
    lead: "", accent: "Pantallas y visualización", tail: " profesional.",
    paragraphs: ["Diseñamos, instalamos e integramos imagen para negocios, empresas, escuelas, auditorios y hogares."],
    ctaLabel: "Cotizar mi Proyecto",
  },
  landings: { eyebrow: "Nuestras soluciones", title: "Elige por dónde empezar", subtitle: "Seis especialidades que se pueden combinar en un mismo proyecto.", items: LANDINGS },
  intro: {
    eyebrow: "Panorama general", lead: "Una sola solución para ", accent: "lo que se tiene que ver",
    paragraphs: ["LED, LCD, proyección o interactivas: cada tecnología sirve para algo distinto. Partimos del uso y del espacio, no del equipo.", "También resolvemos cómo llega la señal, quién la controla y cómo se actualiza el contenido.", "Vendemos e instalamos pantallas en CDMX y México para publicidad, restaurantes, tiendas, escuelas, oficinas, auditorios y hogares."],
    image: photo("auditorios-corporativos/sala-magna-corporativa-dg-audiosound", "Auditorio con pantalla de gran formato"),
    benefits: [
      card("fa-comments", "Asesoría", "Te decimos qué formato conviene y por qué."),
      card("fa-screwdriver-wrench", "Instalación", "Montaje, cableado y puesta en marcha."),
      card("fa-diagram-project", "Integración", "Imagen, audio y control en un sistema."),
      card("fa-user-check", "Capacitación", "Tu equipo sabe usarlo al entregar."),
    ],
  },
  extra: {
    eyebrow: "Tipos de pantallas", title: "¿Qué pantalla necesitas?", subtitle: "Guía rápida para comparar las tecnologías antes de cotizar.",
    items: [
      card("fa-tv", "Pantallas LED gigantes", "Imagen sin marcos y alto brillo para exteriores, escenarios y aparadores."),
      card("fa-desktop", "Pantallas LCD y video walls", "Gran nitidez a corta distancia en interiores."),
      card("fa-pen-nib", "Pantallas interactivas", "Táctiles, para aulas y salas de juntas."),
      card("fa-film", "Proyectores", "Imágenes muy grandes en espacios con luz controlada."),
    ],
  },
  tables: [LCD_VS_LED],
  withProcess: true,
  problem: {
    eyebrow: "Antes de comprar", title: "No hay una pantalla que sirva para todo",
    paragraphs: ["La distancia, la luz, las horas de uso y el contenido cambian la respuesta."],
    cards: [
      card("fa-users", "Quién la ve", "Distancia, ángulo y tamaño de la audiencia."),
      card("fa-sun", "Dónde va", "Luz, muro, estructura y energía."),
      card("fa-clock", "Cuánto se usa", "Horas al día y quién la opera."),
    ],
  },
  includes: {
    eyebrow: "Alcance", title: "Qué podemos resolver", subtitle: "Un proveedor para todo el sistema visual.",
    items: [
      card("fa-tv", "Pantallas y displays", "LED, LCD e interactivas."),
      card("fa-film", "Proyección", "Proyectores y superficies."),
      card("fa-share-nodes", "Distribución de señal", "Extensión, matrices y AV over IP."),
      card("fa-clapperboard", "Contenido", "Reproductores y administración."),
      card("fa-volume-high", "Audio", "Sonido integrado al sistema de imagen."),
      card("fa-screwdriver-wrench", "Instalación y soporte", "Montaje, ajustes y capacitación."),
    ],
  },
  areas: {
    title: "Aplicaciones", subtitle: "Comunicar, presentar, enseñar, vender o entretener.",
    items: [
      { image: photo("retail/showroom-retail-audio-video", "Showroom"), label: "Comercio" },
      { image: photo("salas-de-juntas/sala-directiva-audio-video-dg-audiosound", "Sala de juntas"), label: "Corporativo" },
      { image: photo("educacion/pantallas-inteligentes-sharp-nec-aulas-dg-audiosound", "Aula"), label: "Educación" },
      { image: photo("bares-y-antros/eventos-deportivos-mundial-bares-antros", "Bar con pantallas"), label: "Entretenimiento" },
      { image: photo("gobierno/salas-prensa-gobierno-audio-video-dg-audiosound", "Sala de prensa"), label: "Gobierno" },
      { image: photo("cine-en-casa/sala-cine-en-casa-proyector-4k-dg-audiosound", "Cine en casa"), label: "Hogar" },
    ],
  },
  checks: ["Uso principal", "Distancia y ángulos de visión", "Luz del lugar", "Montaje y energía", "Fuentes y control", "Presupuesto y crecimiento"],
  faq: [
    { question: "¿No sé qué tecnología necesito?", answer: "Es lo normal. Cuéntanos el espacio, la distancia y el uso, y te proponemos la opción que conviene." },
    { question: "¿Se puede combinar con audio?", answer: "Sí. Integramos imagen, sonido y control en el mismo proyecto." },
    { question: "¿Dan servicio en todo México?", answer: "Atendemos Ciudad de México y Estado de México, y evaluamos proyectos en el resto del país." },
    { question: "¿Venden pantallas para publicidad?", answer: "Sí. Según el lugar puede ser una pantalla LED, un display profesional o un sistema de señalización digital." },
    { question: "¿Cuál es la diferencia entre pantalla LED y LCD?", answer: "La LED modular forma una sola imagen sin marcos y alcanza más brillo; la LCD da mucha nitidez de cerca en tamaños definidos." },
    { question: "¿Cuánto cuesta instalar una pantalla?", answer: "Depende de la tecnología, el tamaño, la estructura y el cableado. Con medidas, fotos y uso previsto preparamos la propuesta." },
  ],
  projectTypes: ["Pantalla LED", "LCD o video wall", "Pantalla interactiva", "Proyección", "Distribución y control", "Señalización digital"],
});

export const VISUALIZATION_PAGES: Record<string, ServicePageContent> = {
  "pantallas-y-visualizacion": hub,
  "pantallas-lcd-profesionales": lcd,
  "pantallas-interactivas": interactivas,
  "sistemas-de-proyeccion": proyeccion,
  "distribucion-y-control-av": distribucion,
  "senalizacion-digital": senalizacion,
};

/** Escenas de la pantalla gigante de la página principal. */
export const HUB_SCENES = [
  { label: "Retail", image: photo("retail/retail-promociones-temporada-alta-pantallas", "Tienda con pantallas de gran formato") },
  { label: "Auditorio", image: photo("auditorios-corporativos/sala-magna-corporativa-dg-audiosound", "Auditorio con pantalla gigante") },
  { label: "Aula", image: photo("educacion/pantallas-inteligentes-sharp-nec-aulas-dg-audiosound", "Aula con pantalla interactiva") },
  { label: "Bar", image: photo("bares-y-antros/eventos-deportivos-mundial-bares-antros", "Bar con pantallas durante un partido") },
  { label: "Cine en casa", image: photo("cine-en-casa/sala-cine-en-casa-proyector-4k-dg-audiosound", "Sala de cine en casa con proyector") },
];
