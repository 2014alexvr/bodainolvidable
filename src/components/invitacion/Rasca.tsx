"use client";

import { useEffect, useRef, useState } from "react";

// Foto cubierta de nácar que el invitado raspa con el dedo.
export function Rasca({ foto, texto }: { foto: string; texto: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const pintar = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
      const W = c.width,
        H = c.height;
      let s = 77;
      const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#f4ece2");
      g.addColorStop(0.5, "#e9e0dc");
      g.addColorStop(1, "#efe4d4");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const cols = ["#fbf6ef", "#e4d8ea", "#d9ebe6", "#f3e2c8", "#ecd3d8", "#ffffff", "#dde3f0"];
      for (let i = 0; i < 150; i++) {
        const x = r() * W,
          y = r() * H,
          rr = (20 + r() * 70) * dpr,
          col = cols[i % cols.length];
        const rg = ctx.createRadialGradient(x, y, 0, x, y, rr);
        rg.addColorStop(0, col);
        rg.addColorStop(1, col + "00");
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.ellipse(x, y, rr, rr * (0.3 + r() * 0.5), r() * 3, 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    pintar();

    let raspando = false,
      ultimo: [number, number] | null = null,
      movs = 0;
    const pos = (e: PointerEvent): [number, number] => {
      const b = c.getBoundingClientRect();
      return [((e.clientX - b.left) * c.width) / b.width, ((e.clientY - b.top) * c.height) / b.height];
    };
    const revisar = () => {
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let vacio = 0,
        total = 0;
      for (let i = 3; i < d.length; i += 16) {
        total++;
        if (d[i] < 40) vacio++;
      }
      if (vacio / total > 0.5) setListo(true);
    };
    const raspar = (e: PointerEvent) => {
      if (!raspando) return;
      e.preventDefault();
      const [x, y] = pos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineWidth = c.width * 0.16;
      ctx.beginPath();
      ctx.moveTo(...(ultimo ?? [x, y]));
      ctx.lineTo(x, y);
      ctx.stroke();
      ultimo = [x, y];
      if (++movs % 12 === 0) revisar();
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
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[320px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[999px] border border-dorado/60 shadow-[0_10px_30px_rgba(90,59,40,.15)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={foto} alt="La pareja" className="absolute inset-0 h-full w-full object-cover" />
        <canvas
          ref={cv}
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-1000 ${
            listo ? "pointer-events-none opacity-0" : "cursor-pointer"
          }`}
        />
      </div>
      <figcaption className="mt-4 text-center font-serif text-2xl italic text-burdeos">
        {listo ? texto : "Rasquen para descubrir"}
      </figcaption>
    </figure>
  );
}
