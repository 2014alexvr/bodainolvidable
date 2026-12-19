"use client";

import { useEffect, useRef, useState } from "react";
import { caligrafia } from "./comunes";
import type { Datos2 } from "./datos";

/**
 * Primeras pantallas («presentaciones») de las colecciones nuevas, después de abrir el sobre.
 * - Luna (Medianoche): una luna cubierta de polvo de estrellas que el invitado despeja con el dedo.
 * - Marco (Nácar): la tarjeta con marco en relieve; los nombres se encienden y caen pétalos.
 * - Portal (Burdeo): arco estilo Taj Mahal; los novios caminan hacia la catedral y los nombres brillan arriba.
 */

export function tamanoNombres(n1: string, n2: string, max = 17, ancho = 52) {
  return Math.min(max, ancho / (Math.max(n1.length, n2.length) * 0.3));
}

function Nombres({ d, color, max, ancho }: { d: Datos2; color: string; max: number; ancho: number }) {
  const t = `${tamanoNombres(d.nombre1, d.nombre2, max, ancho)}cqw`;
  return (
    <>
      <p className={`${caligrafia.className} revelar leading-[1.05] [animation-delay:.6s]`} style={{ fontSize: t }}>
        <span className="oro-brillante whitespace-nowrap">{d.nombre1}</span>
      </p>
      <p className={`${caligrafia.className} revelar text-[8cqw] leading-none [animation-delay:1.1s] ${color}`}>&amp;</p>
      <p className={`${caligrafia.className} revelar leading-[1.05] [animation-delay:1.6s]`} style={{ fontSize: t }}>
        <span className="oro-brillante whitespace-nowrap">{d.nombre2}</span>
      </p>
    </>
  );
}

function Desliza({ visible, claro }: { visible: boolean; claro?: boolean }) {
  if (!visible) return null;
  return (
    <div className="pista absolute bottom-[3%] left-0 w-full text-center">
      <p
        className={`text-[2.6cqw] tracking-[0.35em] uppercase ${
          claro ? "text-marfil [text-shadow:0_1px_6px_rgba(0,0,0,.7)]" : "text-cafe"
        }`}
      >
        Desliza hacia abajo
      </p>
      <svg viewBox="0 0 24 24" className={`mx-auto mt-1 h-[6cqw] w-[6cqw] ${claro ? "text-marfil" : "text-cafe"}`} aria-hidden="true">
        <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

/* ================= Medianoche: luna de polvo de estrellas ================= */

type Grano = { x: number; y: number; vx: number; vy: number; r: number; tono: number; fase: number; libre: boolean; vida: number };

export function PresentacionLuna({ d, activa, fondo }: { d: Datos2; activa: boolean; fondo: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const texto = useRef<HTMLDivElement>(null);
  const [revelada, setRevelada] = useState(false);
  const lugar = d.lugares[0];

  useEffect(() => {
    if (!activa) return;
    const c = lienzo.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ajustar = () => {
      c.width = Math.round(c.clientWidth * dpr);
      c.height = Math.round(c.clientHeight * dpr);
    };
    ajustar();
    const W = c.width;
    const H = c.height;
    const R = Math.min(W, H) / 2;
    const cx = W / 2;
    const cy = H / 2;

    // Polvo de estrellas que llena la luna (más denso en el centro).
    const total = 4200;
    const granos: Grano[] = [];
    for (let i = 0; i < total; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = R * 0.97 * Math.sqrt(Math.random());
      granos.push({
        x: cx + Math.cos(a) * rr,
        y: cy + Math.sin(a) * rr,
        vx: 0,
        vy: 0,
        r: (0.8 + Math.random() * 2) * dpr,
        tono: Math.random(),
        fase: Math.random() * 6.28,
        libre: false,
        vida: 1,
      });
    }

    let puntero: { x: number; y: number } | null = null;
    let sueltos = 0;
    let final = false;
    const pos = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      return { x: ((e.clientX - b.left) / b.width) * W, y: ((e.clientY - b.top) / b.height) * H };
    };
    const mover = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.buttons === 0 && e.type === "pointermove") {
        puntero = pos(e); // con mouse basta pasar por encima
      } else puntero = pos(e);
    };
    const soltar = () => (puntero = null);
    c.addEventListener("pointerdown", mover);
    c.addEventListener("pointermove", mover);
    c.addEventListener("pointerup", soltar);
    c.addEventListener("pointerleave", soltar);

    let id = 0;
    const paso = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const alcance = R * 0.36;
      for (const g of granos) {
        if (g.vida <= 0) continue;
        if (!g.libre && puntero) {
          const dx = g.x - puntero.x;
          const dy = g.y - puntero.y;
          const dist = Math.hypot(dx, dy);
          if (dist < alcance) {
            const f = (1 - dist / alcance) * 9 * dpr;
            g.vx += (dx / (dist || 1)) * f + (Math.random() - 0.5) * 2;
            g.vy += (dy / (dist || 1)) * f - 2 * dpr;
            g.libre = true;
            sueltos++;
          }
        }
        if (g.libre) {
          g.x += g.vx;
          g.y += g.vy;
          g.vx *= 0.94;
          g.vy = g.vy * 0.94 - 0.04 * dpr; // el polvo sube como chispas
          g.vida -= 0.012;
        }
        const brillo = 0.55 + 0.45 * Math.sin(t / 380 + g.fase);
        const a = Math.max(0, g.vida) * brillo;
        ctx.fillStyle =
          g.tono < 0.7 ? `rgba(246,214,140,${a})` : g.tono < 0.92 ? `rgba(255,244,214,${a})` : `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, 6.283);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // El mensaje aparece a medida que se despeja el polvo.
      if (texto.current && !final) texto.current.style.opacity = String(0.06 + 0.94 * Math.min(1, sueltos / (total * 0.35)));
      // Al despejar un tercio, el resto se desvanece solo.
      if (!final && sueltos > total * 0.35) {
        final = true;
        for (const g of granos)
          if (!g.libre) {
            g.libre = true;
            g.vx = (g.x - cx) * 0.02 + (Math.random() - 0.5);
            g.vy = (g.y - cy) * 0.02 - Math.random() * 1.5 * dpr;
          }
        setRevelada(true);
        if (navigator.vibrate) navigator.vibrate(12);
      }
      id = requestAnimationFrame(paso);
    };
    id = requestAnimationFrame(paso);
    return () => {
      cancelAnimationFrame(id);
      c.removeEventListener("pointerdown", mover);
      c.removeEventListener("pointermove", mover);
      c.removeEventListener("pointerup", soltar);
      c.removeEventListener("pointerleave", soltar);
    };
  }, [activa]);

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-[1600ms] ${activa ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={fondo} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {activa && <div className="destello pointer-events-none absolute inset-0" />}

      {activa && (
        <>
          <div className="absolute top-[9%] left-1/2 w-[80%] -translate-x-1/2 text-center">
            <p className="revelar text-[2.8cqw] font-medium tracking-[0.5em] text-[#f3d68a] uppercase">Nuestra boda</p>
            <div className="mt-[2cqw]">
              <Nombres d={d} color="text-[#f3d68a]" max={14} ancho={58} />
            </div>
          </div>

          {/* la luna: el texto está debajo y el polvo encima */}
          <div className="absolute top-[47%] left-1/2 aspect-square w-[74%] -translate-x-1/2">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,240,205,.16),rgba(20,28,60,.55)_70%)] shadow-[0_0_60px_rgba(246,214,140,.35)] ring-1 ring-[#f3d68a]/60" />
            <div
              ref={texto}
              style={{ opacity: revelada ? 1 : 0.06 }}
              className="absolute inset-[13%] flex flex-col items-center justify-center text-center transition-opacity duration-500"
            >
              <p className="text-[2.3cqw] tracking-[0.3em] text-[#f3d68a] uppercase">Los invitamos a celebrar</p>
              <p className="mt-[2cqw] font-serif text-[3.6cqw] leading-snug text-marfil italic">
                el comienzo de nuestro para siempre
              </p>
              {lugar && <p className="mt-[2cqw] text-[2.6cqw] tracking-[0.2em] text-marfil/85 uppercase">{lugar.nombre}</p>}
            </div>
            <canvas ref={lienzo} className="absolute inset-0 h-full w-full touch-none" aria-label="Polvo de estrellas: desliza el dedo para despejarlo" />
          </div>

          {!revelada && (
            <p className="pista absolute bottom-[6%] left-0 w-full text-center text-[2.7cqw] tracking-[0.3em] text-[#f3d68a] uppercase [animation-delay:2.5s]">
              ✦ Desliza el dedo sobre la luna ✦
            </p>
          )}
          <Desliza visible={revelada} claro />
        </>
      )}
    </div>
  );
}

/* ================= Nácar: marco en relieve y pétalos ================= */

export function PresentacionMarco({ d, activa, fondo }: { d: Datos2; activa: boolean; fondo: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    if (!activa) return;
    const t = setTimeout(() => setListo(true), 4200);
    return () => clearTimeout(t);
  }, [activa]);

  // Pétalos que caen suavemente, siempre.
  useEffect(() => {
    if (!activa) return;
    const c = lienzo.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(c.clientWidth * dpr);
    c.height = Math.round(c.clientHeight * dpr);
    const W = c.width;
    const H = c.height;
    const nuevo = (arriba: boolean) => ({
      x: Math.random() * W,
      y: arriba ? -20 * dpr - Math.random() * H * 0.3 : Math.random() * H,
      s: (7 + Math.random() * 9) * dpr,
      vy: (0.35 + Math.random() * 0.55) * dpr,
      giro: Math.random() * 6.28,
      vg: (Math.random() - 0.5) * 0.03,
      bal: Math.random() * 6.28,
      tono: Math.random(),
    });
    const petalos = Array.from({ length: 22 }, () => nuevo(false));
    let id = 0;
    const paso = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of petalos) {
        p.y += p.vy;
        p.x += Math.sin(t / 1400 + p.bal) * 0.5 * dpr;
        p.giro += p.vg;
        if (p.y > H + 30 * dpr) Object.assign(p, nuevo(true));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.giro);
        ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t / 900 + p.bal))); // se voltea al caer
        const g = ctx.createLinearGradient(0, -p.s, 0, p.s);
        const base = p.tono < 0.5 ? "250,228,226" : p.tono < 0.85 ? "252,240,232" : "240,214,206";
        g.addColorStop(0, `rgba(${base},.95)`);
        g.addColorStop(1, `rgba(${base},.55)`);
        ctx.fillStyle = g;
        ctx.shadowColor = "rgba(120,70,60,.18)";
        ctx.shadowBlur = 4 * dpr;
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.7, p.s * 0.8, 0, p.s);
        ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.8, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
        ctx.fill();
        ctx.restore();
      }
      id = requestAnimationFrame(paso);
    };
    id = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(id);
  }, [activa]);

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-[1200ms] ${activa ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={fondo} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {activa && (
        <>
          {/* luz que recorre el marco al aparecer */}
          <div className="destello pointer-events-none absolute inset-0" />
          <div className="absolute top-1/2 left-1/2 w-[56%] -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="revelar text-[2.6cqw] font-medium tracking-[0.5em] text-[#9c7a5b] uppercase">Nuestra boda</p>
            <div className="mt-[3cqw]">
              <Nombres d={d} color="text-[#b8925a]" max={13} ancho={44} />
            </div>
            <div className="revelar mx-auto mt-[4cqw] h-px w-[40%] bg-[linear-gradient(90deg,transparent,#c9a46a,transparent)] [animation-delay:2.2s]" />
            <p className="revelar mt-[3cqw] font-serif text-[4.2cqw] leading-snug text-balance text-[#7d5d48] italic [animation-delay:2.6s]">
              Los invitamos a celebrar nuestro amor
            </p>
            {d.lugares[0] && (
              <p className="revelar mt-[1.5cqw] text-[2.4cqw] tracking-[0.25em] text-[#9c7a5b] uppercase [animation-delay:3s]">
                {d.lugares[0].nombre}
              </p>
            )}
          </div>
          <canvas ref={lienzo} className="pointer-events-none absolute inset-0 h-full w-full" />
          <Desliza visible={listo} />
        </>
      )}
    </div>
  );
}

/* ================= Burdeo: portal con los novios caminando a la catedral ================= */

export function PresentacionPortal({
  d,
  activa,
  fondo,
  video,
  claro,
}: {
  d: Datos2;
  activa: boolean;
  fondo: string;
  video?: string;
  /** Panel de color claro (marfil): letras oscuras en vez de doradas. */
  claro?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    if (!activa) return;
    ref.current?.play().catch(() => {});
    const t = setTimeout(() => setListo(true), 4200);
    return () => clearTimeout(t);
  }, [activa]);

  const t = Math.min(11, 78 / ((d.nombre1.length + d.nombre2.length + 3) * 0.42));
  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${activa ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {video ? (
        // El video empieza en el mismo cuadro con que termina la apertura del sobre y se queda en el último.
        <video
          ref={ref}
          src={video}
          poster={fondo}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={fondo} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {activa && (
        <>
          {/* nombres en el panel de terciopelo sobre el arco */}
          <div className="absolute top-[3.2%] left-1/2 flex h-[15%] w-[80%] -translate-x-1/2 flex-col items-center justify-center text-center">
            <p className={`revelar text-[2.5cqw] font-medium tracking-[0.5em] ${claro ? "text-[#8f6f4c]" : "text-[#e9cf94]"} uppercase`}>Nuestra boda</p>
            <p
              className={`${caligrafia.className} revelar mt-[1cqw] leading-[1.15] whitespace-nowrap [animation-delay:.7s] ${claro ? "text-[#9a7330]" : "[text-shadow:0_2px_10px_rgba(0,0,0,.45)]"}`}
              style={{ fontSize: `${t}cqw` }}
            >
              <span className={claro ? undefined : "oro-brillante"}>
                {d.nombre1} &amp; {d.nombre2}
              </span>
            </p>
          </div>
          <Desliza visible={listo} claro />
        </>
      )}
    </div>
  );
}
