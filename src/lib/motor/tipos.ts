// Motor de invitaciones (Etapa 3): el DISEÑO vive en la colección y el CONTENIDO en la pareja.
// Una pareja nueva solo necesita un archivo de datos; no se toca el código de la invitación.

import type { Extra, Hotel, Persona, Pregunta } from "@/components/invitacion/v2/datos";
import type { PistaSello, TipoSello } from "@/components/invitacion/selloIniciales";

/** Diseño compartido por todas las parejas de una colección y color. */
export type Coleccion = {
  id: string;
  nombre: string;
  medios: {
    /** Carpeta con los cuadros de la apertura del sobre. */
    sobre: string;
    cuadrosSobre: number;
    portadaVideo: string;
    portadaInicio: string;
    portadaFin: string;
    /** Fondo de papel que se repite detrás de las secciones. */
    fondo: string;
    /** Posición del sello en cada cuadro (las letras del video se tapan y se escriben las de la pareja). */
    pistaSello?: PistaSello;
    tipoSello?: TipoSello;
    zonaSello?: { cx: number; cy: number; r: number };
    presentacion?: { tipo: "luna" | "marco" | "portal"; fondo: string; video?: string; claro?: boolean };
  };
  /** Canción de la biblioteca propia (Suno) que suena por defecto. */
  musica?: string;
};

export type Invitado = {
  nombre: string;
  personas: number;
  mesa?: number | string;
  /** Mensaje de voz personal (m4a). */
  audio?: string;
};

export type LugarPareja = {
  tipo: string;
  nombre: string;
  detalle: string;
  direccion: string;
  foto: string;
  /** Hora local "HH:MM". */
  hora: string;
  /** Duración en minutos, para el calendario. */
  duracionMin: number;
  /** Solo si es otro día que la boda: "AAAA-MM-DD". */
  fecha?: string;
  /** Enlace de Google Maps; si falta, se arma con el nombre y la dirección. */
  mapa?: string;
};

/** Todo lo que escribe (o completa en su formulario) una pareja. */
export type Pareja = {
  slug: string;
  coleccion: string;
  nombre1: string;
  nombre2: string;
  /** Día de la boda "AAAA-MM-DD" y hora de inicio "HH:MM" (hora local del lugar). */
  fecha: string;
  hora: string;
  /** Zona horaria IANA del lugar, p. ej. "America/Santiago" o "Europe/Madrid". */
  zona: string;
  mensajePase: string;
  /** Invitado que se muestra cuando el enlace no trae código. */
  invitadoGeneral: Invitado;
  /** Lista de invitados por código (?i=CODIGO). Solo se lee en el servidor. */
  invitados?: Record<string, Invitado>;
  lugares: LugarPareja[];
  /** Texto pequeño bajo los nombres en el pie (solo para pruebas internas). */
  etiqueta?: string;
  /** Secciones opcionales. Las que falten no aparecen. */
  secciones?: {
    musica?: string | null;
    carta?: Extra["carta"];
    itinerario?: Extra["itinerario"];
    hoteles?: Hotel[];
    codigoHotel?: string;
    vestimenta?: Extra["vestimenta"];
    personas?: Persona[];
    galeria?: string[];
    trivia?: Pregunta[];
    regalos?: Extra["regalos"];
    hashtag?: string;
    video?: Extra["video"];
    playlist?: string;
    fiesta?: string[];
    contactos?: Extra["contactos"];
  };
};
