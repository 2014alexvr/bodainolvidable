// Datos de una invitación. En la Etapa 7 vendrán de la base de datos
// (formulario oficial de la pareja); por ahora, la colección de prueba.

export type Lugar = {
  titulo: string;
  hora: string;
  nombre: string;
  direccion: string;
  mapa: string;
};

export type DatosInvitacion = {
  slug: string;
  nombre1: string;
  nombre2: string;
  iniciales: [string, string];
  frase: string;
  fechaISO: string; // con zona horaria
  fechaTexto: string;
  ciudad: string;
  lugares: Lugar[];
  programa: { hora: string; texto: string }[];
  vestimenta: string;
  confirmarAntesDe: string;
  regalos: string;
  fotoRasca: string;
  fotoHistoria: string;
  medios: { sobre: string; aperturaA: string; aperturaB: string };
};

export const invitacionPrueba: DatosInvitacion = {
  slug: "prueba",
  nombre1: "Ximena",
  nombre2: "Alex",
  iniciales: ["X", "A"],
  frase: "Junto a nuestras familias, los invitamos a celebrar nuestro matrimonio",
  fechaISO: "2027-05-23T12:00:00-04:00",
  fechaTexto: "Domingo 23 de mayo de 2027",
  ciudad: "Villa Alemana · Viña del Mar",
  lugares: [
    {
      titulo: "Ceremonia",
      hora: "12:00",
      nombre: "Iglesia Restaurando Vidas",
      direccion: "Cumming 47, Villa Alemana",
      mapa: "https://maps.google.com/?q=Cumming+47,+Villa+Alemana",
    },
    {
      titulo: "Celebración",
      hora: "14:00",
      nombre: "Restaurante La Perla del Mar",
      direccion: "Plaza Sucre, Viña del Mar",
      mapa: "https://maps.google.com/?q=Plaza+Sucre,+Viña+del+Mar",
    },
  ],
  programa: [
    { hora: "12:00", texto: "Ceremonia" },
    { hora: "14:00", texto: "Cóctel de bienvenida" },
    { hora: "15:30", texto: "Almuerzo" },
    { hora: "17:00", texto: "Fiesta" },
  ],
  vestimenta: "Formal. Les pedimos evitar el color blanco.",
  confirmarAntesDe: "1 de abril de 2027",
  regalos:
    "Su presencia es nuestro mejor regalo. Si desean hacernos un obsequio, pronto verán aquí nuestra lista de regalos.",
  fotoRasca: "/coleccion-prueba/rasca.jpg",
  fotoHistoria: "/coleccion-prueba/historia.jpg",
  medios: {
    sobre: "/coleccion-prueba/sobre.jpg",
    aperturaA: "/coleccion-prueba/apertura-a.mp4",
    aperturaB: "/coleccion-prueba/apertura-b.mp4",
  },
};
