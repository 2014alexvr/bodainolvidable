import type { Pareja } from "@/lib/motor/tipos";

// Pareja FICTICIA de prueba (Etapa 3): fotos verticales, boda en España (otra zona horaria), todas las secciones.
const F = "/parejas/antonella-y-juan-cristobal/img";
const C3 = "/coleccion-prueba/prueba-3/img";

export const antonellaYJuanCristobal: Pareja = {
  slug: "antonella-y-juan-cristobal",
  coleccion: "buganvilla",
  nombre1: "Antonella",
  nombre2: "Juan Cristóbal",
  fecha: "2028-06-17",
  hora: "19:00",
  zona: "Europe/Madrid",
  etiqueta: "Prueba del motor · Pareja ficticia 2",
  mensajePase: "Sevilla, azahar y las personas que más queremos. No imaginamos este día sin ustedes.",
  invitadoGeneral: { nombre: "Querida familia", personas: 2 },
  invitados: {
    "AJC-101": { nombre: "Abuela Pilar", personas: 1, mesa: 1 },
    "AJC-102": { nombre: "Lucía, Marcos y los peques", personas: 4 },
  },
  lugares: [
    {
      tipo: "Ceremonia",
      nombre: "Iglesia de Santa Cruz",
      detalle: "Barrio de Santa Cruz · Ceremonia religiosa",
      direccion: "Calle Mateos Gago 1, Sevilla",
      foto: "/coleccion-prueba/prueba-2/img/iglesia.webp",
      hora: "19:00",
      duracionMin: 60,
    },
    {
      tipo: "Celebración",
      nombre: "Hacienda Los Naranjos",
      detalle: "Patio principal · Cena y baile",
      direccion: "Carretera de Utrera km 4, Dos Hermanas, Sevilla",
      foto: "/coleccion-prueba/prueba-2/img/salon.webp",
      hora: "21:00",
      duracionMin: 360,
    },
  ],
  secciones: {
    carta: {
      saludo: "Queridísimos:",
      parrafos: [
        "Seis años, dos ciudades y una promesa bajo los naranjos.",
        "Gracias por acompañarnos en cada paso. Ahora queremos que estén con nosotros en el más bonito.",
      ],
      firma: "Con todo nuestro cariño",
    },
    itinerario: [
      { hora: "19:00", titulo: "Ceremonia", detalle: "Iglesia de Santa Cruz", icono: "anillos" },
      { hora: "21:00", titulo: "Cóctel", detalle: "Patio de los naranjos", icono: "copas" },
      { hora: "22:30", titulo: "Cena", detalle: "Salón de la hacienda", icono: "cena" },
      { hora: "00:30", titulo: "Baile", detalle: "Hasta que el cuerpo aguante", icono: "baile" },
      { hora: "03:00", titulo: "Recena", detalle: "Churros con chocolate", icono: "bengalas" },
    ],
    hoteles: [
      {
        nombre: "Hotel Patio de Azahar",
        detalle: "A 5 minutos de la iglesia",
        distancia: "400 m",
        foto: `${C3}/h1.webp`,
        reservar: "https://www.booking.com/",
        mapa: "https://maps.google.com/?q=Sevilla",
      },
      {
        nombre: "Apartamentos La Giralda",
        detalle: "Ideal para familias",
        distancia: "1,2 km",
        foto: `${C3}/h2.webp`,
        reservar: "https://www.booking.com/",
        mapa: "https://maps.google.com/?q=Sevilla",
      },
    ],
    codigoHotel: "BODAAJC28",
    vestimenta: {
      codigo: "Etiqueta",
      detalle: "Traje oscuro para ellos; vestido largo para ellas. En junio hace calor: tejidos ligeros.",
      imagen: `${C3}/vest.webp`,
      colores: [
        { nombre: "Azahar", hex: "#f3e6c8" },
        { nombre: "Albero", hex: "#d9a441" },
        { nombre: "Añil", hex: "#2e3f7f" },
      ],
      reservado: "El blanco, solo para la novia.",
    },
    personas: [
      { rol: "Padres de la novia", nombres: "Inmaculada y Francisco Javier", foto: `${C3}/pp1.webp` },
      { rol: "Padres del novio", nombres: "María de los Ángeles y José Manuel", foto: `${C3}/pp2.webp` },
      { rol: "Padrinos", nombres: "Carmen y Álvaro", foto: `${C3}/pp3.webp` },
    ],
    galeria: ["pareja", "g1", "g2", "g3", "g4"].map((n) => `${F}/${n}.webp`),
    trivia: [
      {
        pregunta: "¿En qué ciudad se conocieron?",
        opciones: ["Madrid", "Sevilla", "Santiago de Chile"],
        correcta: 0,
        dato: "En Madrid, en una clase de flamenco a la que ninguno de los dos quería ir.",
      },
      {
        pregunta: "¿Quién cocina mejor?",
        opciones: ["Antonella", "Juan Cristóbal", "Ninguno de los dos"],
        correcta: 2,
        dato: "Por eso hay recena de churros.",
      },
    ],
    regalos: {
      texto: "Su presencia es nuestro mejor regalo. Si quieren tener un detalle, aquí van algunas opciones.",
      tiendas: [{ nombre: "El Corte Inglés", url: "https://www.elcorteingles.es/listas-de-boda/" }],
      banco: [
        { etiqueta: "Banco", valor: "Banco de Prueba" },
        { etiqueta: "Titular", valor: "Antonella Ruiz" },
        { etiqueta: "IBAN", valor: "ES00 0000 0000 0000 0000 0000" },
      ],
    },
    hashtag: "#AntoYJuanCris",
    video: {
      url: "https://www.youtube.com/results?search_query=boda+sevilla",
      plataforma: "YouTube",
      poster: `${F}/g2.webp`,
    },
    playlist: "https://open.spotify.com/search/rumba%20boda",
    fiesta: [`${F}/f1.webp`],
    contactos: [
      { nombre: "Antonella", whatsapp: "34600000001" },
      { nombre: "Juan Cristóbal", whatsapp: "34600000002" },
    ],
  },
};
