/**
 * Iniciales de la pareja sobre el sello de lacre de la apertura.
 *
 * Los cuadros del sobre traen el sello grabado con unas letras de ejemplo. En cada cuadro:
 * 1. se ubica el sello con la «pista» medida de antemano (centro y radios, en fracción del cuadro);
 * 2. se tapan las letras con cera del mismo color, tomado del propio cuadro;
 * 3. se escriben las iniciales de la pareja en dorado, con relieve.
 * Así un mismo video de colección sirve para cualquier pareja.
 */

/**
 * Por cuadro: [centroX, centroY, radioX, radioY] en fracción del cuadro (y opcionalmente la opacidad 0–1),
 * o null si el sello ya no se ve.
 */
export type PistaSello = ([number, number, number, number] | [number, number, number, number, number] | null)[];

/**
 * Cómo es el sello del video:
 * - "letras": trae letras de ejemplo que hay que tapar con cera (colección Buganvilla).
 * - "liso": viene en blanco; solo se graban las iniciales en el centro (colecciones nuevas).
 */
export type TipoSello = "letras" | "liso";

export type Caja = { x: number; y: number; w: number; h: number };

// Posición de las letras dentro del sello (en radios del sello).
const LETRAS = { dx: 0.03, dy: 0.3, rx: 0.6, ry: 0.21 };

let lamina: HTMLCanvasElement | null = null;

function esCera(r: number, g: number, b: number) {
  return r > 50 && g < 80 && b < 90 && r > g * 1.7 && r > b * 1.3;
}

function mediana(v: number[]) {
  if (!v.length) return 0;
  const o = [...v].sort((a, b) => a - b);
  return o[o.length >> 1];
}

/** Color de cera (mediana) en una franja de filas del recorte. */
function colorCera(d: Uint8ClampedArray, w: number, filaA: number, filaB: number) {
  const r: number[] = [],
    g: number[] = [],
    b: number[] = [];
  for (let y = filaA; y < filaB; y++)
    for (let x = 0; x < w; x += 2) {
      const i = (y * w + x) * 4;
      if (d[i + 3] && esCera(d[i], d[i + 1], d[i + 2])) {
        r.push(d[i]);
        g.push(d[i + 1]);
        b.push(d[i + 2]);
      }
    }
  return r.length > 8 ? `rgb(${mediana(r)},${mediana(g)},${mediana(b)})` : null;
}

export function dibujarIniciales(
  ctx: CanvasRenderingContext2D,
  cuadro: number,
  caja: Caja,
  pista: PistaSello,
  iniciales: [string, string],
  fuente: string,
  tipo: TipoSello = "letras",
) {
  const p = pista[cuadro];
  if (!p) return;
  if (tipo === "liso") return grabarIniciales(ctx, p, caja, iniciales, fuente);
  const sx = caja.x + p[0] * caja.w;
  const sy = caja.y + p[1] * caja.h;
  const rx = p[2] * caja.w;
  const ry = p[3] * caja.h;

  // 1) recorte alrededor de las letras de ejemplo
  const cx = sx + LETRAS.dx * rx;
  const cy = sy + LETRAS.dy * ry;
  const ex = LETRAS.rx * rx;
  const ey = LETRAS.ry * ry;
  const x0 = Math.floor(cx - ex * 1.25);
  const y0 = Math.floor(cy - ey * 1.6);
  const w = Math.ceil(ex * 2.5);
  const h = Math.ceil(ey * 3.2);
  if (w < 6 || h < 6) return;

  let datos: Uint8ClampedArray;
  try {
    datos = ctx.getImageData(x0, y0, w, h).data;
  } catch {
    return;
  }
  const arriba = colorCera(datos, w, 0, Math.floor(h * 0.35));
  const abajo = colorCera(datos, w, Math.floor(h * 0.65), h);
  const medio = colorCera(datos, w, 0, h);
  if (!medio) return;

  // 2) parche de cera con borde difuminado (lámina aparte para recortar con una elipse suave)
  lamina ??= document.createElement("canvas");
  lamina.width = w;
  lamina.height = h;
  const l = lamina.getContext("2d")!;
  const lineal = l.createLinearGradient(0, 0, 0, h);
  lineal.addColorStop(0, arriba ?? medio);
  lineal.addColorStop(0.5, medio);
  lineal.addColorStop(1, abajo ?? medio);
  l.fillStyle = lineal;
  l.fillRect(0, 0, w, h);
  l.globalCompositeOperation = "destination-in";
  l.save();
  l.translate(cx - x0, cy - y0);
  l.scale(ex * 1.2, ey * 1.5);
  const mascara = l.createRadialGradient(0, 0, 0, 0, 0, 1);
  mascara.addColorStop(0, "rgba(0,0,0,1)");
  mascara.addColorStop(0.72, "rgba(0,0,0,1)");
  mascara.addColorStop(1, "rgba(0,0,0,0)");
  l.fillStyle = mascara;
  l.beginPath();
  l.arc(0, 0, 1, 0, Math.PI * 2);
  l.fill();
  l.restore();
  l.globalCompositeOperation = "source-over";
  ctx.drawImage(lamina, x0, y0);

  // 3) iniciales doradas con relieve
  const [a, b] = iniciales.map((t) => t.toLocaleUpperCase("es"));
  let talla = ry * 0.5;
  const amp = 0.62; // el «&» va más chico
  const medir = () => {
    ctx.font = `600 ${talla}px ${fuente}`;
    const wa = ctx.measureText(a).width;
    const wb = ctx.measureText(b).width;
    const esp = talla * 0.28;
    ctx.font = `600 ${talla * amp}px ${fuente}`;
    const wy = ctx.measureText("&").width;
    return { wa, wb, wy, esp, total: wa + wb + wy + esp * 2 };
  };
  let m = medir();
  const maximo = ex * 1.7;
  if (m.total > maximo) {
    talla *= maximo / m.total;
    m = medir();
  }

  ctx.save();
  ctx.textBaseline = "alphabetic";
  const base = cy + talla * 0.34;
  const oro = ctx.createLinearGradient(0, base - talla * 0.72, 0, base);
  oro.addColorStop(0, "#fbeab6");
  oro.addColorStop(0.45, "#d8b25d");
  oro.addColorStop(1, "#9a7128");

  const pinta = (t: string, x: number, size: number) => {
    ctx.font = `600 ${size}px ${fuente}`;
    // sombra (hundido en la cera) y luz (borde superior)
    ctx.fillStyle = "rgba(35,0,8,.55)";
    ctx.fillText(t, x + size * 0.02, base + size * 0.035);
    ctx.fillStyle = "rgba(255,240,200,.35)";
    ctx.fillText(t, x - size * 0.012, base - size * 0.02);
    ctx.fillStyle = oro;
    ctx.fillText(t, x, base);
  };
  let x = cx - m.total / 2;
  pinta(a, x, talla);
  x += m.wa + m.esp;
  pinta("&", x, talla * amp);
  x += m.wy + m.esp;
  pinta(b, x, talla);
  ctx.restore();
}

/** Iniciales grabadas (hundidas) en el centro de un sello liso de cera dorada. */
function grabarIniciales(
  ctx: CanvasRenderingContext2D,
  p: NonNullable<PistaSello[number]>,
  caja: Caja,
  iniciales: [string, string],
  fuente: string,
) {
  const alfa = p[4] ?? 1;
  if (alfa <= 0.02) return;
  const cx = caja.x + p[0] * caja.w;
  const cy = caja.y + p[1] * caja.h;
  const rx = p[2] * caja.w;
  const ry = p[3] * caja.h;
  const texto = `${iniciales[0].toLocaleUpperCase("es")}&${iniciales[1].toLocaleUpperCase("es")}`;
  let talla = Math.min(rx, ry) * 0.62;
  ctx.font = `italic 600 ${talla}px ${fuente}`;
  const ancho = ctx.measureText(texto).width;
  if (ancho > rx * 1.35) {
    talla *= (rx * 1.35) / ancho;
    ctx.font = `italic 600 ${talla}px ${fuente}`;
  }
  ctx.save();
  ctx.globalAlpha = alfa;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Escala vertical si el sello se ve achatado por la perspectiva.
  ctx.translate(cx, cy);
  ctx.scale(1, Math.min(1, ry / rx));
  // Grabado: borde claro abajo, sombra arriba y fondo bronce.
  ctx.fillStyle = "rgba(255,245,215,.55)";
  ctx.fillText(texto, 0, talla * 0.03);
  ctx.fillStyle = "rgba(60,38,8,.55)";
  ctx.fillText(texto, 0, -talla * 0.025);
  ctx.fillStyle = "#8a6526";
  ctx.fillText(texto, 0, 0);
  ctx.restore();
}
