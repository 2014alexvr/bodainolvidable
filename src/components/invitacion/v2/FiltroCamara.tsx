"use client";

import { useEffect, useRef, useState } from "react";
import { Aparece, Titulo, caligrafia } from "./comunes";
import type { Datos2 } from "./datos";

/** Dibuja el marco dorado de la boda sobre un lienzo de w×h. */
function dibujarMarco(ctx: CanvasRenderingContext2D, w: number, h: number, d: Datos2, fuente: string, hashtag: string) {
  const u = w / 100;
  ctx.save();

  // velo suave en los bordes
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(60,20,10,.45)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // franja inferior para el texto
  const fb = ctx.createLinearGradient(0, h * 0.72, 0, h);
  fb.addColorStop(0, "rgba(78,11,24,0)");
  fb.addColorStop(1, "rgba(78,11,24,.85)");
  ctx.fillStyle = fb;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // doble marco dorado
  const oro = ctx.createLinearGradient(0, 0, w, h);
  oro.addColorStop(0, "#f6e3a8");
  oro.addColorStop(0.35, "#c9a24a");
  oro.addColorStop(0.55, "#fff4cf");
  oro.addColorStop(0.8, "#b98a2c");
  oro.addColorStop(1, "#f6e3a8");
  ctx.strokeStyle = oro;
  ctx.lineWidth = 1.2 * u;
  ctx.strokeRect(3 * u, 3 * u, w - 6 * u, h - 6 * u);
  ctx.lineWidth = 0.4 * u;
  ctx.strokeRect(5 * u, 5 * u, w - 10 * u, h - 10 * u);

  // esquinas ornamentales
  const esquina = (x: number, y: number, sx: number, sy: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.lineWidth = 0.6 * u;
    ctx.beginPath();
    ctx.moveTo(0, 12 * u);
    ctx.bezierCurveTo(0, 4 * u, 4 * u, 0, 12 * u, 0);
    ctx.moveTo(3 * u, 12 * u);
    ctx.bezierCurveTo(3 * u, 6 * u, 6 * u, 3 * u, 12 * u, 3 * u);
    ctx.stroke();
    ctx.fillStyle = oro;
    ctx.beginPath();
    ctx.arc(6 * u, 6 * u, 1.3 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  esquina(5 * u, 5 * u, 1, 1);
  esquina(w - 5 * u, 5 * u, -1, 1);
  esquina(5 * u, h - 5 * u, 1, -1);
  esquina(w - 5 * u, h - 5 * u, -1, -1);

  // textos
  ctx.textAlign = "center";
  ctx.shadowColor = "rgba(40,10,5,.6)";
  ctx.shadowBlur = 2 * u;
  ctx.fillStyle = oro;
  ctx.font = `${13 * u}px ${fuente}`;
  ctx.fillText(`${d.nombre1} & ${d.nombre2}`, w / 2, h - 15 * u);
  ctx.font = `500 ${3.2 * u}px Georgia, serif`;
  ctx.fillStyle = "#f6efe4";
  ctx.fillText(`${d.dia} · ${d.mes} · 20${d.anio}   ${hashtag}`, w / 2, h - 8.5 * u);
  ctx.restore();
}

export function SeccionFiltro({ d, hashtag }: { d: Datos2; hashtag: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const marco = useRef<HTMLCanvasElement>(null);
  const flujo = useRef<MediaStream | null>(null);
  const [estado, setEstado] = useState<"inicio" | "camara" | "foto" | "error">("inicio");
  const [foto, setFoto] = useState("");
  const fuente = caligrafia.style.fontFamily;

  const apagar = () => {
    flujo.current?.getTracks().forEach((t) => t.stop());
    flujo.current = null;
  };
  useEffect(() => apagar, []);

  // marco sobre la vista previa
  useEffect(() => {
    if (estado !== "camara") return;
    const c = marco.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.width = r.width * 2;
    c.height = r.height * 2;
    dibujarMarco(c.getContext("2d")!, c.width, c.height, d, fuente, hashtag);
  }, [estado, d, fuente, hashtag]);

  const encender = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 } }, audio: false });
      flujo.current = s;
      setEstado("camara");
      requestAnimationFrame(() => {
        if (video.current) {
          video.current.srcObject = s;
          video.current.play().catch(() => {});
        }
      });
    } catch {
      setEstado("error");
    }
  };

  const disparar = () => {
    const v = video.current;
    if (!v || !v.videoWidth) return;
    const W = 1080;
    const H = 1440;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d")!;
    // recorte tipo "cover" y efecto espejo (cámara frontal)
    const esc = Math.max(W / v.videoWidth, H / v.videoHeight);
    const vw = v.videoWidth * esc;
    const vh = v.videoHeight * esc;
    ctx.save();
    ctx.translate(W, 0);
    ctx.scale(-1, 1);
    ctx.filter = "saturate(1.08) contrast(1.04) sepia(.12) brightness(1.03)";
    ctx.drawImage(v, (W - vw) / 2, (H - vh) / 2, vw, vh);
    ctx.restore();
    dibujarMarco(ctx, W, H, d, fuente, hashtag);
    setFoto(c.toDataURL("image/jpeg", 0.9));
    apagar();
    setEstado("foto");
  };

  const compartir = async () => {
    try {
      const blob = await (await fetch(foto)).blob();
      const archivo = new File([blob], "boda-ximena-alex.jpg", { type: "image/jpeg" });
      if (navigator.canShare?.({ files: [archivo] })) {
        await navigator.share({ files: [archivo], title: `${d.nombre1} & ${d.nombre2}` });
        return;
      }
    } catch {
      /* si se cancela, no pasa nada */
    }
    const a = document.createElement("a");
    a.href = foto;
    a.download = "boda-ximena-alex.jpg";
    a.click();
  };

  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Tómate una foto" titulo="Filtro de la boda" />
      <Aparece retraso={150}>
        <div className="mx-auto mt-10 max-w-[340px]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] bg-[linear-gradient(160deg,#3a0d16,#7a1426)] shadow-[0_16px_40px_rgba(90,59,40,.3)] ring-1 ring-dorado/40">
            {estado === "camara" && (
              <>
                <video ref={video} muted playsInline className="absolute inset-0 h-full w-full -scale-x-100 object-cover [filter:saturate(1.08)_contrast(1.04)_sepia(.12)_brightness(1.03)]" />
                <canvas ref={marco} className="pointer-events-none absolute inset-0 h-full w-full" />
              </>
            )}
            {estado === "foto" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={foto} alt="Tu foto con el filtro de la boda" className="fundido absolute inset-0 h-full w-full object-cover" />
            )}
            {(estado === "inicio" || estado === "error") && (
              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center text-marfil">
                <div className="absolute inset-3 rounded-[12px] border border-[#f3d68a]/60" />
                <svg viewBox="0 0 48 48" className="h-14 w-14 text-[#f3d68a]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6 16a3 3 0 0 1 3-3h6l3-4h12l3 4h6a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" />
                  <circle cx="24" cy="25" r="8" />
                </svg>
                <p className={`${caligrafia.className} mt-3 text-4xl text-[#f3d68a]`}>
                  {d.nombre1} &amp; {d.nombre2}
                </p>
                <p className="mt-2 text-[13px] text-marfil/85">
                  {estado === "error"
                    ? "No pudimos abrir la cámara. Revisen el permiso de cámara del navegador."
                    : "Usa nuestro marco dorado y guarda tu foto para compartirla."}
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex justify-center gap-3">
            {(estado === "inicio" || estado === "error") && (
              <button type="button" onClick={encender} className="rounded-full bg-burdeos px-7 py-3 text-[11px] tracking-[0.25em] text-marfil uppercase shadow-md">
                Abrir cámara
              </button>
            )}
            {estado === "camara" && (
              <button
                type="button"
                onClick={disparar}
                aria-label="Tomar foto"
                className="h-16 w-16 rounded-full border-4 border-burdeos bg-[#f3d68a] shadow-[0_6px_16px_rgba(78,11,24,.4)] active:scale-95"
              />
            )}
            {estado === "foto" && (
              <>
                <button type="button" onClick={compartir} className="rounded-full bg-burdeos px-6 py-3 text-[11px] tracking-[0.25em] text-marfil uppercase shadow-md">
                  Guardar o compartir
                </button>
                <button
                  type="button"
                  onClick={encender}
                  className="rounded-full border border-burdeos/60 bg-white/60 px-6 py-3 text-[11px] tracking-[0.25em] text-burdeos uppercase"
                >
                  Otra
                </button>
              </>
            )}
          </div>
        </div>
      </Aparece>
    </section>
  );
}
