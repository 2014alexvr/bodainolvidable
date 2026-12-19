// Datos de la prueba 2 (colección de ejemplo internacional).
// Nombres reales de la pareja de prueba; lugares, horarios y números inventados.

import type { PistaSello, TipoSello } from "../selloIniciales";

export type Lugar2 = {
  tipo: string;
  nombre: string;
  detalle: string;
  fechaHora: string;
  direccion: string;
  foto: string;
  mapa: string;
  inicioISO: string;
  finISO: string;
};

export type Persona = { rol: string; nombres: string; foto: string };
export type Hotel = { nombre: string; detalle: string; distancia: string; foto: string; reservar: string; mapa: string };
export type Pregunta = { pregunta: string; opciones: string[]; correcta: number; dato: string };

/** Secciones de la invitación completa. Cada sección aparece solo si trae datos. */
export type Extra = {
  /** Código del pase que va en el QR. */
  codigoPase: string;
  /** Música de fondo; si falta, no hay reproductor. */
  musica?: string;
  carta?: { saludo: string; parrafos: string[]; firma: string };
  itinerario?: { hora: string; titulo: string; detalle: string; icono: "anillos" | "copas" | "cena" | "baile" | "musica" | "bengalas" }[];
  hoteles?: Hotel[];
  codigoHotel?: string;
  vestimenta?: { codigo: string; detalle: string; imagen: string; colores: { nombre: string; hex: string }[]; reservado: string };
  personas?: Persona[];
  galeria?: string[];
  trivia?: Pregunta[];
  regalos?: { texto: string; tiendas: { nombre: string; url: string }[]; banco: { etiqueta: string; valor: string }[] };
  hashtag?: string;
  // El video se ve en una plataforma externa (YouTube, Vimeo…), nunca alojado aquí, por derechos de autor.
  video?: { url: string; plataforma: string; poster: string };
  playlist?: string;
  fiesta?: string[];
  contactos?: { nombre: string; whatsapp: string }[];
  negocioWhatsapp: string;
};

export type Datos2 = {
  slug: string;
  nombre1: string;
  nombre2: string;
  fechaISO: string;
  dia: string;
  mes: string;
  anio: string;
  fechaLarga: string;
  invitadoPorDefecto: string;
  personas: number;
  /** Número de mesa; si aún no está asignada se muestra «Por asignar». */
  mesa?: number | string;
  /** Código del invitado (?i=…): va en el QR y en la confirmación. */
  codigoInvitado?: string;
  mensajePase: string;
  audioPase?: string;
  /** Texto bajo los nombres en el pie. */
  etiqueta?: string;
  /** Secciones de la segunda etapa (prueba 3 en adelante). */
  extra?: Extra;
  medios: {
    sobre: string;
    cuadrosSobre: number;
    portadaVideo: string;
    portadaInicio: string;
    portadaFin: string;
    fondo: string;
    /** Posición del sello en cada cuadro, para escribir las iniciales de la pareja encima. */
    pistaSello?: PistaSello;
    tipoSello?: TipoSello;
    /** Zona que se toca para abrir (el sello), en fracción del cuadro. */
    zonaSello?: { cx: number; cy: number; r: number };
    /** Primera pantalla después del sobre. Sin dato: la portada con video (cisnes). */
    presentacion?: { tipo: "luna" | "marco" | "portal"; fondo: string; video?: string; claro?: boolean };
  };
  lugares: Lugar2[];
};

const M = "/coleccion-prueba/prueba-2";

export const prueba2: Datos2 = {
  slug: "prueba-2",
  nombre1: "Ximena",
  nombre2: "Alex",
  fechaISO: "2027-05-23T17:00:00+02:00",
  dia: "23",
  mes: "05",
  anio: "27",
  fechaLarga: "Domingo 23 de mayo de 2027",
  etiqueta: "Prueba 2 · Primera etapa",
  invitadoPorDefecto: "Hermana Pia y Familia",
  personas: 2,
  mesa: 4,
  mensajePase:
    "Hay personas que hacen más bonito cualquier momento, y ustedes son de esas. Nos haría muy felices verlos ese día, celebrando a nuestro lado.",
  audioPase: `${M}/audio/saludo-pia.m4a`,
  medios: {
    sobre: `${M}/sobre`,
    cuadrosSobre: 169,
    portadaVideo: `${M}/cisnes.mp4`,
    portadaInicio: `${M}/img/portada-inicio.webp`,
    portadaFin: `${M}/img/portada-fin.webp`,
    fondo: `${M}/img/fondo.webp`,
  },
  lugares: [
    {
      tipo: "Ceremonia",
      nombre: "Catedral de San Gabriel",
      detalle: "Nave central · Ceremonia religiosa",
      fechaHora: "Domingo 23 de mayo de 2027 · 17:00 h",
      direccion: "Plaza de la Catedral 1, Casco Antiguo",
      foto: `${M}/img/iglesia.webp`,
      mapa: "https://maps.google.com/?q=Catedral+de+San+Gabriel",
      inicioISO: "20270523T150000Z",
      finISO: "20270523T163000Z",
    },
    {
      tipo: "Fiesta",
      nombre: "Villa Aurora",
      detalle: "Terraza de los Jardines · Cena y baile",
      fechaHora: "Domingo 23 de mayo de 2027 · 19:30 h",
      direccion: "Camino del Lago 8, Colina de los Olivos",
      foto: `${M}/img/salon.webp`,
      mapa: "https://maps.google.com/?q=Villa+Aurora",
      inicioISO: "20270523T173000Z",
      finISO: "20270524T000000Z",
    },
  ],
};

const M3 = "/coleccion-prueba/prueba-3";
const img = (n: string) => `${M3}/img/${n}.webp`;

// Prueba 3: reutiliza los medios de la prueba 2 que no cambian y agrega los nuevos en su propia carpeta.
export const prueba3: Datos2 = {
  ...prueba2,
  slug: "prueba-3",
  etiqueta: "Prueba 3 · Invitación completa",
  // Fondo en espejo: se repite sin que se note la unión.
  medios: { ...prueba2.medios, fondo: `${M3}/img/fondo-espejo.webp` },
  extra: {
    codigoPase: "XA-0423",
    musica: `${M3}/audio/musica.m4a`,
    carta: {
      saludo: "Queridos familia y amigos:",
      parrafos: [
        "Nos conocimos un martes cualquiera, de esos que no prometen nada. Sin saberlo, ese día empezó la historia más bonita de nuestras vidas.",
        "Hemos reído, viajado, discutido por tonterías y aprendido que el amor se construye en los detalles. Hoy queremos dar el paso más importante, y no lo imaginamos sin ustedes.",
        "Gracias por acompañarnos en cada etapa. Nos encantará celebrar este día a su lado, con música, abrazos y mucha alegría.",
      ],
      firma: "Con todo nuestro cariño",
    },
    itinerario: [
      { hora: "17:00", titulo: "Ceremonia", detalle: "Catedral de San Gabriel", icono: "anillos" },
      { hora: "18:30", titulo: "Cóctel de bienvenida", detalle: "Jardines de Villa Aurora", icono: "copas" },
      { hora: "19:30", titulo: "Cena", detalle: "Terraza de los Jardines", icono: "cena" },
      { hora: "21:30", titulo: "Primer baile", detalle: "Los novios abren la pista", icono: "baile" },
      { hora: "22:00", titulo: "¡Fiesta!", detalle: "Música y baile hasta tarde", icono: "musica" },
      { hora: "02:00", titulo: "Despedida", detalle: "Salida con bengalas", icono: "bengalas" },
    ],
    hoteles: [
      {
        nombre: "Hotel Casa Ámbar",
        detalle: "Hotel boutique en el Casco Antiguo",
        distancia: "A 3 minutos a pie de la catedral",
        foto: img("h1"),
        reservar: "https://www.booking.com",
        mapa: "https://maps.google.com/?q=Hotel+Casa+Ambar",
      },
      {
        nombre: "Lago Sereno Resort",
        detalle: "Habitaciones con vista al lago y piscina",
        distancia: "A 8 minutos en auto de Villa Aurora",
        foto: img("h2"),
        reservar: "https://www.booking.com",
        mapa: "https://maps.google.com/?q=Lago+Sereno+Resort",
      },
    ],
    codigoHotel: "BODAXA27",
    vestimenta: {
      codigo: "Etiqueta formal",
      detalle: "Ellas, vestido largo. Ellos, traje oscuro o esmoquin.",
      imagen: img("vest"),
      colores: [
        { nombre: "Burdeos", hex: "#7a1426" },
        { nombre: "Champaña", hex: "#e8d3a8" },
        { nombre: "Dorado", hex: "#c9a24a" },
        { nombre: "Verde oliva", hex: "#6b7044" },
        { nombre: "Azul noche", hex: "#1f2a44" },
      ],
      reservado: "El blanco y el marfil, reservados para la novia.",
    },
    personas: [
      { rol: "Padres de la novia", nombres: "Rosa y Fernando", foto: img("pp1") },
      { rol: "Padres del novio", nombres: "Elena y Martín", foto: img("pp2") },
      { rol: "Padrinos", nombres: "Camila y Andrés", foto: img("pp3") },
    ],
    galeria: ["pareja", "g1", "g2", "g3", "g4", "g5"].map(img),
    trivia: [
      {
        pregunta: "¿Dónde se conocieron?",
        opciones: ["En la universidad", "En un café", "En un viaje"],
        correcta: 1,
        dato: "Fue en un café, un martes cualquiera. Ella pidió el último croissant… y él se lo cedió.",
      },
      {
        pregunta: "¿Quién dijo «te quiero» primero?",
        opciones: ["Ximena", "Alex", "Los dos a la vez"],
        correcta: 1,
        dato: "Alex, a los tres meses, mientras caminaban bajo la lluvia.",
      },
      {
        pregunta: "¿Dónde fue la propuesta?",
        opciones: ["En la playa", "En una terraza junto al lago", "En casa"],
        correcta: 1,
        dato: "En una terraza junto al lago, al atardecer y con velas.",
      },
    ],
    regalos: {
      texto: "Su presencia es nuestro mejor regalo. Si además desean tener un detalle con nosotros, aquí les dejamos algunas opciones.",
      tiendas: [
        { nombre: "Amazon", url: "https://www.amazon.com/wedding/" },
        { nombre: "Crate & Barrel", url: "https://www.crateandbarrel.com/gift-registry/" },
        { nombre: "El Corte Inglés", url: "https://www.elcorteingles.es/listas-de-boda/" },
      ],
      banco: [
        { etiqueta: "Banco", valor: "Banco Aurora" },
        { etiqueta: "Titular", valor: "Ximena y Alex" },
        { etiqueta: "Cuenta", valor: "0000-1234-5678" },
        { etiqueta: "Correo", valor: "regalos@ximenayalex.com" },
      ],
    },
    hashtag: "#XimenaYAlex2027",
    video: {
      url: "https://www.youtube.com/results?search_query=video+boda+Ximena+y+Alex",
      plataforma: "YouTube",
      poster: img("video-poster"),
    },
    playlist: "https://open.spotify.com/search/boda%20rom%C3%A1ntica",
    fiesta: ["f1", "f2", "f3", "f4"].map(img),
    contactos: [
      { nombre: "Ximena", whatsapp: "56900000001" },
      { nombre: "Alex", whatsapp: "56900000002" },
    ],
    negocioWhatsapp: "56900000099",
  },
};

// Prueba 4: igual a la 3, con el filtro de cámara corregido.
export const prueba4: Datos2 = {
  ...prueba3,
  slug: "prueba-4",
  etiqueta: "Prueba 4 · Invitación completa",
};

// Prueba 5: el video de los novios pasa a ser un enlace externo (YouTube).
export const prueba5: Datos2 = {
  ...prueba4,
  slug: "prueba-5",
  etiqueta: "Prueba 5 · Invitación completa",
};
