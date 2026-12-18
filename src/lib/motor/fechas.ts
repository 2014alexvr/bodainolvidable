// Fechas de la invitación calculadas a partir de la fecha, la hora y la zona horaria de la boda.
// Así nadie tiene que escribir a mano el día de la semana, el mes ni las horas en UTC.

/** Diferencia (ms) entre la hora local de `zona` y UTC en el instante `ts`. */
function desfase(ts: number, zona: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zona,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(ts)
      .map((x) => [x.type, x.value]),
  );
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - ts;
}

/** Instante UTC (ms) de una fecha "AAAA-MM-DD" y hora "HH:MM" en la zona horaria indicada. */
export function instante(fecha: string, hora: string, zona: string) {
  const [a, m, d] = fecha.split("-").map(Number);
  const [h, mi] = hora.split(":").map(Number);
  const local = Date.UTC(a, m - 1, d, h, mi);
  let ts = local - desfase(local, zona);
  ts = local - desfase(ts, zona); // segunda pasada por si cae en un cambio de horario
  return ts;
}

/** "Sábado 13 de noviembre de 2027" */
export function fechaLarga(fecha: string) {
  const [a, m, d] = fecha.split("-").map(Number);
  const t = new Intl.DateTimeFormat("es", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
    .format(Date.UTC(a, m - 1, d, 12))
    .replace(",", "");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Formato de Google Calendar: 20271113T210000Z */
export function isoCalendario(ts: number) {
  return new Date(ts).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Partes cortas de la fecha para el rasca y el pase: dd, mm, aa. */
export function partes(fecha: string) {
  const [a, m, d] = fecha.split("-");
  return { dia: d, mes: m, anio: a.slice(2) };
}
