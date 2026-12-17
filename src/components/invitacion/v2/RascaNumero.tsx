"use client";

import { useEffect, useRef, useState } from "react";

/** Círculo de lámina dorada que se raspa con el dedo para descubrir un número. */
export function RascaNumero({ valor, onListo }: { valor: string; onListo: () => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [listo, setListo] = useState(false);
  const avisado = useRef(false);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = c.clientWidth * dpr;
    c.height = c.clientHeight * dpr;
    const W = c.width;
    const H = c.height;

    // Lámina dorada con brillo y textura fina.
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#8a6a2c");
    g.addColorStop(0.28, "#e9cf86");
    g.addColorStop(0.5, "#b98d3e");
    g.addColorStop(0.72, "#f3dea0");
    g.addColorStop(1, "#7d5e24");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    let s = 9;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(255,246,210,.35)" : "rgba(90,60,20,.18)";
      ctx.fillRect(r() * W, r() * H, dpr, dpr);
    }
    // Ornamento central: pequeña flor grabada.
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.strokeStyle = "rgba(255,244,214,.75)";
    ctx.lineWidth = 1.2 * dpr;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, -W * 0.11, W * 0.045, W * 0.1, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, W * 0.035, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Anillo interior.
    ctx.strokeStyle = "rgba(255,240,200,.6)";
    ctx.lineWidth = 1.5 * dpr;
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, W * 0.42, 0, Math.PI * 2);
    ctx.stroke();

    let raspando = false;
    let ultimo: [number, number] | null = null;
    let movs = 0;
    const pos = (e: PointerEvent): [number, number] => {
      const b = c.getBoundingClientRect();
      return [((e.clientX - b.left) * W) / b.width, ((e.clientY - b.top) * H) / b.height];
    };
    const revisar = () => {
      const d = ctx.getImageData(0, 0, W, H).data;
      let vacio = 0;
      let total = 0;
      for (let i = 3; i < d.length; i += 24) {
        total++;
        if (d[i] < 40) vacio++;
      }
      if (vacio / total > 0.35 && !avisado.current) {
        avisado.current = true;
        setListo(true);
        onListo();
      }
    };
    const raspar = (e: PointerEvent) => {
      if (!raspando) return;
      e.preventDefault();
      const [x, y] = pos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineWidth = W * 0.34;
      ctx.beginPath();
      ctx.moveTo(...(ultimo ?? [x, y]));
      ctx.lineTo(x, y);
      ctx.stroke();
      ultimo = [x, y];
      if (++movs % 6 === 0) revisar();
    };
    const bajar = (e: PointerEvent) => {
      raspando = true;
      ultimo = null;
      c.setPointerCapture(e.pointerId);
      raspar(e);
    };
    const subir = () => {
      raspando = false;
      ultimo = null;
      revisar();
    };
    c.addEventListener("pointerdown", bajar);
    c.addEventListener("pointermove", raspar);
    c.addEventListener("pointerup", subir);
    c.addEventListener("pointercancel", subir);
    return () => {
      c.removeEventListener("pointerdown", bajar);
      c.removeEventListener("pointermove", raspar);
      c.removeEventListener("pointerup", subir);
      c.removeEventListener("pointercancel", subir);
    };
  }, [onListo]);

  return (
    <div className="relative aspect-square w-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffdf8,#f3eadb)] shadow-[0_8px_22px_rgba(90,59,40,.22),inset_0_0_0_1px_rgba(184,146,74,.55)]">
      <span
        className={`absolute inset-0 flex items-center justify-center font-serif text-[11cqw] leading-none text-burdeos transition-transform duration-700 ${
          listo ? "scale-110" : ""
        }`}
      >
        {valor}
      </span>
      <canvas
        ref={cv}
        className={`absolute inset-0 h-full w-full touch-none rounded-full transition-opacity duration-700 ${
          listo ? "pointer-events-none opacity-0" : "cursor-pointer"
        }`}
      />
    </div>
  );
}
