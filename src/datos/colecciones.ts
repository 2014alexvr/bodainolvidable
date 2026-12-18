import type { PistaSello } from "@/components/invitacion/selloIniciales";
import type { Coleccion } from "@/lib/motor/tipos";
import pistaBuganvilla from "./sello-buganvilla.json";

// Diseños disponibles. Cada pareja elige uno con `coleccion: "<id>"`.
const P2 = "/coleccion-prueba/prueba-2";

export const colecciones: Record<string, Coleccion> = {
  buganvilla: {
    id: "buganvilla",
    nombre: "Buganvilla",
    medios: {
      sobre: `${P2}/sobre`,
      cuadrosSobre: 169,
      portadaVideo: `${P2}/cisnes.mp4`,
      portadaInicio: `${P2}/img/portada-inicio.webp`,
      portadaFin: `${P2}/img/portada-fin.webp`,
      fondo: "/coleccion-prueba/prueba-3/img/fondo-espejo.webp",
      pistaSello: pistaBuganvilla as PistaSello,
    },
    musica: "/coleccion-prueba/prueba-3/audio/musica.m4a",
  },
};
