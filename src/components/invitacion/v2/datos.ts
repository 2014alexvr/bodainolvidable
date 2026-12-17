// Datos de la prueba 2 (colección de ejemplo internacional).
// Nombres reales de la pareja de prueba; lugares, horarios y números inventados.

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
  mesa: number;
  mensajePase: string;
  audioPase?: string;
  medios: {
    sobre: string;
    cuadrosSobre: number;
    portadaVideo: string;
    portadaInicio: string;
    portadaFin: string;
    fondo: string;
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
