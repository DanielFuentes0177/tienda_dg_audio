/** Tablas de referencia. Las distancias usan la regla de altura de imagen x 6 (general) y x 4 (texto fino), pantalla 16:9. */
export const SIZE_TABLE = {
  title: "¿Qué tamaño de pantalla necesito?",
  subtitle: "Guía según la distancia de la persona más alejada.",
  head: ["Tamaño", "Videos e imágenes", "Texto y detalle"],
  rows: [
    ["43 pulgadas", "hasta 3.2 m", "hasta 2.1 m"],
    ["55 pulgadas", "hasta 4.1 m", "hasta 2.7 m"],
    ["65 pulgadas", "hasta 4.9 m", "hasta 3.2 m"],
    ["75 pulgadas", "hasta 5.6 m", "hasta 3.7 m"],
    ["86 pulgadas", "hasta 6.4 m", "hasta 4.3 m"],
    ["98 pulgadas", "hasta 7.3 m", "hasta 4.9 m"],
  ],
  note: "Valores aproximados para orientar. La disponibilidad de cada tamaño y la elección final se confirman en la propuesta.",
};

export const LCD_VS_LED = {
  title: "Pantalla LCD o pantalla LED",
  subtitle: "Diferencias principales para decidir.",
  head: ["", "LCD profesional", "LED modular"],
  rows: [
    ["Uniones", "En video wall se ven líneas entre monitores", "Una sola imagen sin marcos"],
    ["Vista de cerca", "Muy nítida", "Depende del paso de pixel"],
    ["Tamaños", "Medidas definidas por monitor", "Se arma por módulos a la medida"],
    ["Brillo", "Pensado sobre todo para interior", "Alcanza el brillo para exterior"],
    ["Uso típico", "Oficinas, menús, salas y aulas", "Fachadas, escenarios y muros grandes"],
  ],
  note: "Comparación general; cada equipo tiene sus propias especificaciones.",
};

export const PITCH_TABLE = {
  title: "¿Qué paso de pixel necesito?",
  subtitle: "Guía según desde dónde se va a mirar la pantalla LED.",
  head: ["Paso de pixel", "Distancia mínima aproximada", "Uso típico"],
  rows: [
    ["1.5 a 2 mm", "desde 2 m", "Salas de juntas, recepciones y aparadores de cerca"],
    ["2.5 a 3 mm", "desde 3 m", "Tiendas, restaurantes y auditorios"],
    ["4 a 6 mm", "desde 5 m", "Escenarios, salones grandes y exteriores cercanos"],
    ["8 a 10 mm", "desde 10 m", "Fachadas y publicidad a distancia"],
  ],
  note: "Referencia general: la distancia en metros es parecida al paso en milímetros. Se confirma según el contenido y el equipo.",
};

export const PROJECTION_TABLE = {
  title: "¿Qué tamaño de imagen conviene proyectar?",
  subtitle: "Guía según la distancia de la persona más alejada, en formato 16:9.",
  head: ["Diagonal", "Ancho aproximado", "Videos e imágenes", "Texto y detalle"],
  rows: [
    ["100 pulgadas", "2.2 m", "hasta 7.5 m", "hasta 5 m"],
    ["120 pulgadas", "2.7 m", "hasta 9 m", "hasta 6 m"],
    ["150 pulgadas", "3.3 m", "hasta 11 m", "hasta 7.5 m"],
    ["200 pulgadas", "4.4 m", "hasta 15 m", "hasta 10 m"],
  ],
  note: "Valores aproximados. El proyector y su luminosidad se eligen según la luz del lugar y la distancia disponible.",
};

export const SIGNAL_TABLE = {
  title: "¿Extensor, matriz o AV over IP?",
  subtitle: "Punto de partida según lo que quieres lograr.",
  head: ["Tu situación", "Lo que suele convenir", "A considerar"],
  rows: [
    ["Una fuente a una pantalla lejana", "Extensor HDMI", "Distancia y tipo de cable"],
    ["Una fuente en varias pantallas", "Distribuidor de video", "Todas muestran lo mismo"],
    ["Varias fuentes y varias pantallas", "Matriz de video", "Definir cuántas entradas y salidas"],
    ["Muchas pantallas o crecimiento futuro", "AV over IP", "Requiere una red preparada"],
  ],
  note: "Orientación general; el diseño final depende de distancias, resolución y equipos existentes.",
};

export const SIGNAGE_TABLE = {
  title: "Memoria USB o señalización digital",
  subtitle: "Cuándo vale la pena un sistema.",
  head: ["", "TV con memoria USB", "Señalización digital"],
  rows: [
    ["Cambiar contenido", "Ir a cada pantalla", "Desde un solo lugar, con conexión"],
    ["Horarios", "Manual", "Programados"],
    ["Varias sucursales", "Difícil de mantener igual", "Misma operación para todas"],
    ["Conviene si", "Es una pantalla que casi no cambia", "Cambias seguido o tienes varias"],
  ],
  note: "Las funciones exactas dependen del reproductor y del sistema de administración que se elija.",
};
