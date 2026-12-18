import type { Datos2, Lugar2 } from "@/components/invitacion/v2/datos";
import { fechaLarga, instante, isoCalendario, partes } from "./fechas";
import type { Coleccion, Pareja } from "./tipos";

/** WhatsApp de Boda Inolvidable para el botón «¿Quieres la tuya?». */
const NEGOCIO_WHATSAPP = "56900000099";

/**
 * Arma los datos que dibuja la invitación a partir de la pareja, su colección y (si viene) el código del invitado.
 * Corre solo en el servidor: la lista completa de invitados nunca llega al navegador.
 */
export function armarInvitacion(p: Pareja, c: Coleccion, codigo?: string): Datos2 {
  const clave = codigo?.trim().toUpperCase();
  const invitado = (clave && p.invitados?.[clave]) || p.invitadoGeneral;
  const codigoValido = clave && p.invitados?.[clave] ? clave : undefined;
  const { dia, mes, anio } = partes(p.fecha);

  const lugares: Lugar2[] = p.lugares.map((l) => {
    const f = l.fecha ?? p.fecha;
    const inicio = instante(f, l.hora, p.zona);
    return {
      tipo: l.tipo,
      nombre: l.nombre,
      detalle: l.detalle,
      fechaHora: `${fechaLarga(f)} · ${l.hora} h`,
      direccion: l.direccion,
      foto: l.foto,
      mapa: l.mapa ?? `https://maps.google.com/?q=${encodeURIComponent(`${l.nombre}, ${l.direccion}`)}`,
      inicioISO: isoCalendario(inicio),
      finISO: isoCalendario(inicio + l.duracionMin * 60_000),
    };
  });

  const s = p.secciones;
  const iniciales = `${p.nombre1[0]}${p.nombre2[0]}`.toUpperCase();

  return {
    slug: p.slug,
    nombre1: p.nombre1,
    nombre2: p.nombre2,
    fechaISO: new Date(instante(p.fecha, p.hora, p.zona)).toISOString(),
    dia,
    mes,
    anio,
    fechaLarga: fechaLarga(p.fecha),
    invitadoPorDefecto: invitado.nombre,
    personas: invitado.personas,
    mesa: invitado.mesa,
    codigoInvitado: codigoValido,
    mensajePase: p.mensajePase,
    audioPase: invitado.audio,
    etiqueta: p.etiqueta,
    medios: c.medios,
    lugares,
    extra: s && {
      ...s,
      codigoPase: codigoValido ?? `${iniciales}-${dia}${mes}`,
      // null = la pareja no quiere música; sin dato = la de la colección.
      musica: s.musica === null ? undefined : (s.musica ?? c.musica),
      negocioWhatsapp: NEGOCIO_WHATSAPP,
    },
  };
}
