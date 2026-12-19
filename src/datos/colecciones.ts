import type { PistaSello } from "@/components/invitacion/selloIniciales";
import type { Coleccion } from "@/lib/motor/tipos";
import pistaBuganvilla from "./sello-buganvilla.json";
import pistaMedianoche from "./sello-medianoche.json";
import pistaNacar from "./sello-nacar.json";
import pistaBurdeo from "./sello-burdeo.json";
import pistaBurdeoMarfil from "./sello-burdeo-marfil.json";
import pistaBurdeoMorado from "./sello-burdeo-morado.json";
import pistaBurdeoNegro from "./sello-burdeo-negro.json";
import pistaBurdeoVerde from "./sello-burdeo-verde.json";

// Diseños disponibles. Cada pareja elige uno con `coleccion: "<id>"`.
const P2 = "/coleccion-prueba/prueba-2";

/**
 * Colección Burdeo y sus colores: sobre de terciopelo con sello liso que se abre en luz
 * y un portal estilo Taj Mahal con los novios caminando hacia la catedral.
 * Cada color tiene su carpeta en /coleccion-prueba/<id>.
 */
function burdeo(id: string, nombre: string, pista: unknown, claro = false): Coleccion {
  const C = `/coleccion-prueba/${id}`;
  return {
    id,
    nombre,
    medios: {
      sobre: `${C}/sobre`,
      cuadrosSobre: 193,
      portadaVideo: `${P2}/cisnes.mp4`,
      portadaInicio: `${P2}/img/portada-inicio.webp`,
      portadaFin: `${P2}/img/portada-fin.webp`,
      fondo: "/coleccion-prueba/prueba-3/img/fondo-espejo.webp",
      pistaSello: pista as PistaSello,
      tipoSello: "liso",
      zonaSello: { cx: 0.5, cy: 0.5, r: 0.18 },
      presentacion: { tipo: "portal", fondo: `${C}/img/portal.webp`, video: `${C}/portal.mp4`, claro },
    },
    musica: "/coleccion-prueba/prueba-3/audio/musica.m4a",
  };
}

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
  burdeo: burdeo("burdeo", "Burdeo", pistaBurdeo),
  "burdeo-marfil": burdeo("burdeo-marfil", "Burdeo · Marfil", pistaBurdeoMarfil, true),
  "burdeo-morado": burdeo("burdeo-morado", "Burdeo · Morado noche", pistaBurdeoMorado),
  "burdeo-negro": burdeo("burdeo-negro", "Burdeo · Negro y oro", pistaBurdeoNegro),
  "burdeo-verde": burdeo("burdeo-verde", "Burdeo · Verde olivo", pistaBurdeoVerde),
};
