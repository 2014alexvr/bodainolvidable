import type { Pareja } from "@/lib/motor/tipos";

// Pareja FICTICIA de prueba (Etapa 3): nombres largos, fotos horizontales, boda en Chile.
// Usa menos secciones (sin hoteles, trivia, video ni personas especiales) para probar que se ocultan solas.
const F = "/parejas/maximiliano-y-maria-fernanda/img";
const C3 = "/coleccion-prueba/prueba-3/img";

export const maximilianoYMariaFernanda: Pareja = {
  slug: "maximiliano-y-maria-fernanda",
  coleccion: "buganvilla",
  nombre1: "Maximiliano Alejandro",
  nombre2: "María Fernanda",
  fecha: "2027-11-13",
  hora: "18:30",
  zona: "America/Santiago",
  etiqueta: "Prueba del motor · Pareja ficticia 1",
  mensajePase:
    "Queremos compartir con ustedes el día más importante de nuestras vidas, entre viñedos, buena mesa y mucho cariño.",
  invitadoGeneral: { nombre: "Querida familia", personas: 2 },
  invitados: {
    "MAX-001": { nombre: "Tía Carmen y Tío Rodrigo", personas: 2, mesa: 3 },
    "MAX-002": { nombre: "Familia Valenzuela Riquelme", personas: 4, mesa: 7 },
  },
  lugares: [
    {
      tipo: "Ceremonia",
      nombre: "Capilla Viña Los Aromos",
      detalle: "Ceremonia religiosa al aire libre",
      direccion: "Ruta 68 km 62, Casablanca, Valparaíso",
      foto: "/coleccion-prueba/prueba-2/img/iglesia.webp",
      hora: "18:30",
      duracionMin: 60,
    },
    {
      tipo: "Fiesta",
      nombre: "Viña Los Aromos",
      detalle: "Salón de barricas · Cena y baile",
      direccion: "Ruta 68 km 62, Casablanca, Valparaíso",
      foto: "/coleccion-prueba/prueba-2/img/salon.webp",
      hora: "20:00",
      duracionMin: 360,
    },
  ],
  secciones: {
    carta: {
      saludo: "Queridos amigos y familia:",
      parrafos: [
        "Nos conocimos en un asado de amigos en Valparaíso y, desde entonces, cada atardecer es mejor si es juntos.",
        "Este 13 de noviembre queremos celebrar con ustedes el comienzo de nuestra nueva vida.",
      ],
      firma: "Con todo nuestro cariño",
    },
    itinerario: [
      { hora: "18:30", titulo: "Ceremonia", detalle: "Capilla de la viña", icono: "anillos" },
      { hora: "19:30", titulo: "Cóctel", detalle: "Terraza de los viñedos", icono: "copas" },
      { hora: "21:00", titulo: "Cena", detalle: "Salón de barricas", icono: "cena" },
      { hora: "23:00", titulo: "Fiesta", detalle: "¡A bailar!", icono: "baile" },
    ],
    vestimenta: {
      codigo: "Formal de verano",
      detalle: "Traje y corbata para ellos; vestido largo o de cóctel para ellas. Tacos cómodos: hay pasto.",
      imagen: `${C3}/vest.webp`,
      colores: [
        { nombre: "Terracota", hex: "#b5643c" },
        { nombre: "Oliva", hex: "#6b7044" },
        { nombre: "Arena", hex: "#d8c3a5" },
      ],
      reservado: "El blanco, reservado para la novia.",
    },
    galeria: ["pareja", "g1", "g2", "g3", "g4"].map((n) => `${F}/${n}.webp`),
    regalos: {
      texto: "Su presencia es el mejor regalo. Si quieren hacernos un detalle, pueden hacerlo por transferencia.",
      tiendas: [],
      banco: [
        { etiqueta: "Banco", valor: "Banco de Prueba" },
        { etiqueta: "Titular", valor: "Maximiliano Alejandro Pérez" },
        { etiqueta: "RUT", valor: "11.111.111-1" },
        { etiqueta: "Cuenta corriente", valor: "00-000-00000-00" },
        { etiqueta: "Correo", valor: "regalos@ejemplo.cl" },
      ],
    },
    hashtag: "#MaxiYMaraFer",
    playlist: "https://open.spotify.com/search/cumbia%20boda",
    fiesta: [`${F}/f1.webp`],
    contactos: [{ nombre: "María Fernanda", whatsapp: "56900000011" }],
  },
};
