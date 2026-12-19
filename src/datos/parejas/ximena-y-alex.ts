import { prueba3 } from "@/components/invitacion/v2/datos";
import type { Pareja } from "@/lib/motor/tipos";

// Ximena y Alex (pareja de prueba interna) armada con el motor, para probar colecciones nuevas.
// (el código del pase y el WhatsApp del negocio los pone el motor)
const secciones: Pareja["secciones"] = { ...prueba3.extra! };
delete (secciones as Record<string, unknown>).codigoPase;
delete (secciones as Record<string, unknown>).negocioWhatsapp;

const base: Omit<Pareja, "slug" | "coleccion" | "etiqueta"> = {
  nombre1: "Ximena",
  nombre2: "Alex",
  fecha: "2027-05-23",
  hora: "17:00",
  zona: "Europe/Madrid",
  mensajePase: prueba3.mensajePase,
  invitadoGeneral: { nombre: "Hermana Pia y Familia", personas: 2, mesa: 4, audio: prueba3.audioPase },
  lugares: [
    {
      tipo: "Ceremonia",
      nombre: "Catedral de San Gabriel",
      detalle: "Nave central · Ceremonia religiosa",
      direccion: "Plaza de la Catedral 1, Casco Antiguo",
      foto: "/coleccion-prueba/prueba-2/img/iglesia.webp",
      mapa: "https://maps.google.com/?q=Catedral+de+San+Gabriel",
      hora: "17:00",
      duracionMin: 90,
    },
    {
      tipo: "Fiesta",
      nombre: "Villa Aurora",
      detalle: "Terraza de los Jardines · Cena y baile",
      direccion: "Camino del Lago 8, Colina de los Olivos",
      foto: "/coleccion-prueba/prueba-2/img/salon.webp",
      mapa: "https://maps.google.com/?q=Villa+Aurora",
      hora: "19:30",
      duracionMin: 270,
    },
  ],
  // La música de la colección reemplaza a la de la prueba 3.
  secciones: { ...secciones, musica: undefined },
};

export const prueba6: Pareja = { ...base, slug: "prueba-6", coleccion: "medianoche", etiqueta: "Prueba 6 · Colección Medianoche" };
export const prueba7: Pareja = { ...base, slug: "prueba-7", coleccion: "nacar", etiqueta: "Prueba 7 · Colección Nácar" };
export const prueba8: Pareja = { ...base, slug: "prueba-8", coleccion: "burdeo", etiqueta: "Prueba 8 · Colección Burdeo" };
export const prueba9: Pareja = { ...base, slug: "prueba-9", coleccion: "burdeo-marfil", etiqueta: "Prueba 9 · Burdeo Marfil" };
export const prueba10: Pareja = { ...base, slug: "prueba-10", coleccion: "burdeo-morado", etiqueta: "Prueba 10 · Burdeo Morado noche" };
export const prueba11: Pareja = { ...base, slug: "prueba-11", coleccion: "burdeo-negro", etiqueta: "Prueba 11 · Burdeo Negro y oro" };
export const prueba12: Pareja = { ...base, slug: "prueba-12", coleccion: "burdeo-verde", etiqueta: "Prueba 12 · Burdeo Verde olivo" };
