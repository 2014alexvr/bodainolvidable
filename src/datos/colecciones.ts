import type { PistaSello } from "@/components/invitacion/selloIniciales";
import type { Coleccion } from "@/lib/motor/tipos";
import pistaBuganvilla from "./sello-buganvilla.json";
import pistaMedianoche from "./sello-medianoche.json";
import pistaNacar from "./sello-nacar.json";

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
  // Colecciones nuevas (Etapa 4, en prueba): sello liso con iniciales grabadas y presentación propia.
  medianoche: {
    id: "medianoche",
    nombre: "Medianoche",
    medios: {
      sobre: "/coleccion-prueba/medianoche/sobre",
      cuadrosSobre: 193,
      portadaVideo: `${P2}/cisnes.mp4`,
      portadaInicio: `${P2}/img/portada-inicio.webp`,
      portadaFin: `${P2}/img/portada-fin.webp`,
      fondo: "/coleccion-prueba/prueba-3/img/fondo-espejo.webp",
      pistaSello: pistaMedianoche as PistaSello,
      tipoSello: "liso",
      zonaSello: { cx: 0.48, cy: 0.46, r: 0.16 },
      presentacion: { tipo: "luna", fondo: "/coleccion-prueba/medianoche/img/fondo.webp" },
    },
    musica: "/coleccion-prueba/prueba-3/audio/musica.m4a",
  },
  nacar: {
    id: "nacar",
    nombre: "Nácar",
    medios: {
      sobre: "/coleccion-prueba/nacar/sobre",
      cuadrosSobre: 347,
      portadaVideo: `${P2}/cisnes.mp4`,
      portadaInicio: `${P2}/img/portada-inicio.webp`,
      portadaFin: `${P2}/img/portada-fin.webp`,
      fondo: "/coleccion-prueba/prueba-3/img/fondo-espejo.webp",
      pistaSello: pistaNacar as PistaSello,
      tipoSello: "liso",
      zonaSello: { cx: 0.49, cy: 0.465, r: 0.16 },
      presentacion: { tipo: "marco", fondo: "/coleccion-prueba/nacar/img/marco.webp" },
    },
    musica: "/coleccion-prueba/prueba-3/audio/musica.m4a",
  },
  burdeo: {
    id: "burdeo",
    nombre: "Burdeo",
    medios: {
      sobre: "/coleccion-prueba/burdeo/sobre",
      cuadrosSobre: 193,
      portadaVideo: `${P2}/cisnes.mp4`,
      portadaInicio: `${P2}/img/portada-inicio.webp`,
      portadaFin: `${P2}/img/portada-fin.webp`,
      fondo: "/coleccion-prueba/prueba-3/img/fondo-espejo.webp",
      zonaSello: { cx: 0.5, cy: 0.5, r: 0.18 },
      presentacion: {
        tipo: "portal",
        fondo: "/coleccion-prueba/burdeo/img/portal.webp",
        video: "/coleccion-prueba/burdeo/portal.mp4",
      },
    },
    musica: "/coleccion-prueba/prueba-3/audio/musica.m4a",
  },
};
