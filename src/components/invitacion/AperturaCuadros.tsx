"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { dibujarIniciales, type PistaSello, type TipoSello } from "./selloIniciales";

/**
 * Apertura cinematográfica por secuencia de cuadros (no es un <video>).
 * - Los cuadros WebP se precargan y se dibujan en un canvas: sin cortes,
 *   sin esperas de decodificación y sin bloqueos del iPhone en ahorro de batería.
 * - Encima va una capa de luz dorada (suma de luz) sincronizada con cada cuadro.
 */

export type Luz = {
  /** centro de la luz, en fracción del cuadro (0–1) */
  cx: number;
  cy: number;
  /** curva de intensidad: pares [progreso 0–1, intensidad 0–1] */
  curva: [number, number][];
};

type Props = {
  carpeta: string; // p. ej. "/coleccion-prueba/apertura"
  cuadros: number; // cantidad de cuadros: f001.webp … fNNN.webp
  fps?: number;
  luz: Luz;
  /** zona tocable (el sello), en fracción del cuadro */
  zona: { cx: number; cy: number; r: number };
  pista?: string;
  onFin: () => void;
  /** se llama en el instante del toque (sirve para habilitar video/audio en iPhone) */
  onToque?: () => void;
  children?: React.ReactNode; // lo que aparece sobre el último cuadro
  /** Iniciales de la pareja sobre el sello (tapa las letras de ejemplo del video). */
  sello?: { pista: PistaSello; iniciales: [string, string]; tipo?: TipoSello };
};

const nombre = (i: number) => `f${String(i + 1).padStart(3, "0")}.webp`;

function intensidad(curva: [number, number][], p: number) {
  if (p <= curva[0][0]) return curva[0][1];
  for (let i = 1; i < curva.length; i++) {
    const [p1, v1] = curva[i];
    const [p0, v0] = curva[i - 1];
    if (p <= p1) {
      const t = (p - p0) / (p1 - p0);
      const s = t * t * (3 - 2 * t); // suavizado
      return v0 + (v1 - v0) * s;
    }
  }
  return curva[curva.length - 1][1];
}

export function AperturaCuadros({ carpeta, cuadros, fps = 24, luz, zona, pista, onFin, onToque, children, sello }: Props) {
  // En una ref para que dibujar() no cambie en cada render (evita recargar los cuadros).
  const selloRef = useRef(sello);
  const actual = useRef(0);
  useEffect(() => {
    selloRef.current = sello;
  }, [sello]);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const brillo = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<HTMLImageElement[]>([]);
  const listo = useRef<boolean[]>([]);
  const terminada = useRef(false);
  const [cargados, setCargados] = useState(0);
  const [estado, setEstado] = useState<"espera" | "cargando" | "abriendo" | "abierta">("espera");
  const destellos = useRef<{ x: number; y: number; vx: number; vy: number; v: number; r: number }[]>([]);

  // Dibuja un cuadro cubriendo el lienzo (como object-fit: cover).
  const dibujar = useCallback((i: number) => {
    const c = lienzo.current;
    const img = imgs.current[i];
    if (!c || !img || !img.complete || !img.naturalWidth) return;
    const ctx = c.getContext("2d")!;
    const s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    actual.current = i;
    const caja = { x: (c.width - w) / 2, y: (c.height - h) / 2, w, h };
    ctx.drawImage(img, caja.x, caja.y, w, h);
    const se = selloRef.current;
    if (se) {
      const fuente =
        getComputedStyle(document.body).getPropertyValue("--font-cormorant").trim() || "Georgia, serif";
      dibujarIniciales(ctx, i, caja, se.pista, se.iniciales, fuente, se.tipo);
    }
  }, []);

  // Cuando termina de cargar la tipografía, se vuelve a dibujar el primer cuadro con las iniciales definitivas.
  useEffect(() => {
    if (!sello) return;
    document.fonts?.ready.then(() => dibujar(actual.current));
  }, [sello, dibujar]);

  // Capa de luz dorada: halo, rayos y destellos, con mezcla aditiva.
  const dibujarLuz = useCallback(
    (p: number, t: number) => {
      const c = brillo.current;
      if (!c) return;
      const ctx = c.getContext("2d")!;
      ctx.clearRect(0, 0, c.width, c.height);
      const k = intensidad(luz.curva, p);
      if (k <= 0.001 && destellos.current.length === 0) return;
      const W = c.width;
      const H = c.height;
      const x = luz.cx * W;
      const y = luz.cy * H;
      ctx.globalCompositeOperation = "lighter";

      // halo central
      const R = W * (0.35 + 0.55 * k);
      const g = ctx.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, `rgba(255,236,190,${0.9 * k})`);
      g.addColorStop(0.25, `rgba(242,200,120,${0.55 * k})`);
      g.addColorStop(0.6, `rgba(200,150,60,${0.18 * k})`);
      g.addColorStop(1, "rgba(180,130,40,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // rayos que giran lentamente
      const n = 14;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + t * 0.00012 + Math.sin(i * 7.3) * 0.2;
        const largo = W * (0.6 + 0.5 * Math.abs(Math.sin(i * 3.1 + t * 0.0007))) * (0.4 + k);
        const ancho = 0.035 + 0.03 * Math.abs(Math.sin(i * 1.7));
        const gr = ctx.createRadialGradient(x, y, 0, x, y, largo);
        gr.addColorStop(0, `rgba(255,230,170,${0.32 * k})`);
        gr.addColorStop(1, "rgba(255,210,120,0)");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arc(x, y, largo, a - ancho, a + ancho);
        ctx.closePath();
        ctx.fill();
      }

      // destellos de polvo dorado
      if (k > 0.15 && destellos.current.length < 70 && Math.random() < k) {
        const ang = Math.random() * Math.PI * 2;
        const vel = 0.4 + Math.random() * 1.6;
        destellos.current.push({
          x: x + Math.cos(ang) * W * 0.05,
          y: y + Math.sin(ang) * W * 0.05,
          vx: Math.cos(ang) * vel,
          vy: Math.sin(ang) * vel - 0.5,
          v: 1,
          r: 0.6 + Math.random() * 2,
        });
      }
      const dpr = W / c.clientWidth || 1;
      destellos.current = destellos.current.filter((d) => {
        d.x += d.vx * dpr;
        d.y += d.vy * dpr;
        d.vy -= 0.01;
        d.v -= 0.012;
        if (d.v <= 0) return false;
        const rr = d.r * dpr * 3;
        const gd = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, rr);
        gd.addColorStop(0, `rgba(255,240,200,${d.v})`);
        gd.addColorStop(1, "rgba(255,200,100,0)");
        ctx.fillStyle = gd;
        ctx.fillRect(d.x - rr, d.y - rr, rr * 2, rr * 2);
        return true;
      });
      ctx.globalCompositeOperation = "source-over";
    },
    [luz],
  );

  // Ajusta el tamaño de los lienzos a la pantalla (con densidad de píxeles).
  useEffect(() => {
    const ajustar = () => {
      for (const c of [lienzo.current, brillo.current]) {
        if (!c) continue;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = Math.round(c.clientWidth * dpr);
        c.height = Math.round(c.clientHeight * dpr);
      }
      dibujar(estado === "abierta" ? cuadros - 1 : 0);
    };
    ajustar();
    window.addEventListener("resize", ajustar);
    return () => window.removeEventListener("resize", ajustar);
  }, [dibujar, estado, cuadros]);

  // Precarga: primero el cuadro 1 (se ve al instante), luego el resto.
  useEffect(() => {
    let vivo = true;
    const lista: HTMLImageElement[] = [];
    let listos = 0;
    for (let i = 0; i < cuadros; i++) {
      const im = new Image();
      im.decoding = "async";
      im.src = `${carpeta}/${nombre(i)}`;
      const ok = () => {
        if (!vivo) return;
        listo.current[i] = true;
        listos++;
        setCargados(listos);
        if (i === 0) dibujar(0);
      };
      im.decode().then(ok, ok);
      lista.push(im);
    }
    imgs.current = lista;
    listo.current = new Array(cuadros).fill(false);
    return () => {
      vivo = false;
    };
  }, [carpeta, cuadros, dibujar]);

  // Brillo suave del sello mientras espera el toque.
  useEffect(() => {
    if (estado !== "espera" && estado !== "cargando") return;
    let id = 0;
    const bucle = (t: number) => {
      const pulso = 0.1 + 0.08 * Math.sin(t / 500);
      dibujarLuz(0, t);
      const c = brillo.current;
      if (c) {
        const ctx = c.getContext("2d")!;
        ctx.globalCompositeOperation = "lighter";
        const x = luz.cx * c.width;
        const y = luz.cy * c.height;
        const g = ctx.createRadialGradient(x, y, 0, x, y, c.width * 0.22);
        g.addColorStop(0, `rgba(255,225,160,${pulso})`);
        g.addColorStop(1, "rgba(255,200,120,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.globalCompositeOperation = "source-over";
      }
      id = requestAnimationFrame(bucle);
    };
    id = requestAnimationFrame(bucle);
    return () => cancelAnimationFrame(id);
  }, [estado, dibujarLuz, luz]);

  const reproducir = useCallback(() => {
    setEstado("abriendo");
    if (navigator.vibrate) navigator.vibrate(18);
    let inicio = performance.now();
    const dur = (cuadros / fps) * 1000;
    let ultimo = -1;
    let previo = inicio;
    const paso = (t: number) => {
      let p = Math.min((t - inicio) / dur, 1);
      let i = Math.min(Math.floor(p * cuadros), cuadros - 1);
      // si el cuadro aún no llega, se congela el tiempo (nunca salta cuadros)
      if (!listo.current[i] && ultimo >= 0) {
        inicio += t - previo;
        p = Math.min((t - inicio) / dur, 1);
        i = Math.max(ultimo, 0);
      }
      previo = t;
      if (i !== ultimo) {
        dibujar(i);
        ultimo = i;
      }
      dibujarLuz(p, t);
      if (p < 1 || destellos.current.length) {
        requestAnimationFrame(paso);
      } else {
        brillo.current?.getContext("2d")?.clearRect(0, 0, brillo.current.width, brillo.current.height);
      }
      if (p >= 1 && ultimo === cuadros - 1) {
        if (!terminada.current) {
          terminada.current = true;
          setEstado("abierta");
          onFin();
        }
      }
    };
    requestAnimationFrame(paso);
  }, [cuadros, fps, dibujar, dibujarLuz, onFin]);

  // Si tocaron antes de terminar la carga, parte apenas esté todo listo.
  useEffect(() => {
    if (estado !== "cargando" || cargados < cuadros * 0.35) return;
    const id = setTimeout(reproducir, 0);
    return () => clearTimeout(id);
  }, [estado, cargados, cuadros, reproducir]);

  function tocar() {
    if (estado !== "espera") return;
    onToque?.();
    if (cargados >= cuadros * 0.35) reproducir();
    else setEstado("cargando");
  }

  const avance = Math.min(cargados / (cuadros * 0.35), 1);

  return (
    <div className="absolute inset-0">
      <canvas ref={lienzo} className="absolute inset-0 h-full w-full" />
      <canvas ref={brillo} className="pointer-events-none absolute inset-0 h-full w-full" />

      {(estado === "espera" || estado === "cargando") && (
        <button
          type="button"
          aria-label="Abrir la invitación"
          onClick={tocar}
          className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
          style={{
            left: `${zona.cx * 100}%`,
            top: `${zona.cy * 100}%`,
            width: `${zona.r * 200}%`,
            aspectRatio: "1",
          }}
        >
          {estado === "cargando" && (
            <svg viewBox="0 0 100 100" className="absolute inset-[-8%] h-[116%] w-[116%] -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="rgba(255,226,160,.8)"
                strokeWidth="1.2"
                strokeDasharray={`${avance * 301.6} 301.6`}
              />
            </svg>
          )}
        </button>
      )}

      {estado === "espera" && pista && (
        <p className="pista pointer-events-none absolute bottom-[8%] left-0 w-full text-center font-serif text-[5.4cqw] text-cafe italic [text-shadow:0_0_14px_#fbf8f2,0_0_6px_#fbf8f2,0_0_2px_#fbf8f2]">
          {pista}
        </p>
      )}

      {estado === "abierta" && children}
    </div>
  );
}
