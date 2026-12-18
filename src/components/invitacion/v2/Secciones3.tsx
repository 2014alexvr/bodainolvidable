"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import QRCode from "qrcode";
import { Aparece, Ornamento, Titulo, caligrafia } from "./comunes";
import type { Datos2, Extra } from "./datos";

/* ---------- estilos compartidos ---------- */

const tarjeta = "rounded-[22px] bg-[#fbf7f0]/92 shadow-[0_16px_40px_rgba(90,59,40,.18)] ring-1 ring-dorado/30";
const btn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-burdeos px-6 py-2.5 text-[11px] tracking-[0.25em] text-marfil uppercase shadow-md active:scale-[.97] transition";
const btn2 =
  "inline-flex items-center justify-center gap-2 rounded-full border border-burdeos/60 bg-white/60 px-6 py-2.5 text-[11px] tracking-[0.25em] text-burdeos uppercase active:scale-[.97] transition";

/* ---------- estado del pase (se comparte entre el pase y la confirmación) ---------- */

export type EstadoPase = "pendiente" | "confirmado" | "no-asiste";

function suscribirPase(aviso: () => void) {
  window.addEventListener("pase-estado", aviso);
  window.addEventListener("storage", aviso);
  return () => {
    window.removeEventListener("pase-estado", aviso);
    window.removeEventListener("storage", aviso);
  };
}

const sinCambios = () => () => {};

export function useEstadoPase(slug: string): [EstadoPase, (e: EstadoPase) => void] {
  const clave = `pase-estado-${slug}`;
  const estado = useSyncExternalStore(
    suscribirPase,
    () => (localStorage.getItem(clave) as EstadoPase) || "pendiente",
    () => "pendiente" as EstadoPase,
  );
  const guardar = (e: EstadoPase) => {
    localStorage.setItem(clave, e);
    window.dispatchEvent(new Event("pase-estado"));
  };
  return [estado, guardar];
}

export function useInvitado(defecto: string) {
  return useSyncExternalStore(
    sinCambios,
    () => new URLSearchParams(window.location.search).get("invitado")?.slice(0, 60) || defecto,
    () => defecto,
  );
}

/* ---------- QR del pase ---------- */

export function PaseQR({ d, invitado }: { d: Datos2; invitado: string }) {
  const x = d.extra!;
  const [svg, setSvg] = useState("");
  const [estado] = useEstadoPase(d.slug);

  useEffect(() => {
    // Con lista de invitados, el QR lleva el código personal; si no, el nombre del enlace.
    const url = d.codigoInvitado
      ? `${window.location.origin}/invitacion/${d.slug}?i=${encodeURIComponent(d.codigoInvitado)}`
      : `${window.location.origin}/invitacion/${d.slug}?invitado=${encodeURIComponent(invitado)}&pase=${x.codigoPase}`;
    QRCode.toString(url, { type: "svg", margin: 0, color: { dark: "#5a1020", light: "#00000000" }, errorCorrectionLevel: "M" })
      .then(setSvg)
      .catch(() => {});
  }, [d.slug, d.codigoInvitado, invitado, x.codigoPase]);

  const etiqueta = { pendiente: "Por confirmar", confirmado: "Confirmado", "no-asiste": "No asistirá" }[estado];
  const color = {
    pendiente: "bg-dorado/15 text-[#8a6a1f] ring-dorado/50",
    confirmado: "bg-[#6b7044]/15 text-[#4f5530] ring-[#6b7044]/50",
    "no-asiste": "bg-cafe/10 text-cafe ring-cafe/30",
  }[estado];

  return (
    <div className="mt-5 flex items-center gap-4 border-t border-dorado/40 pt-5 text-left">
      <div className="shrink-0 rounded-lg bg-white/80 p-2 ring-1 ring-dorado/40">
        <div className="h-[84px] w-[84px] [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      <div className="min-w-0">
        <p className="text-[9px] tracking-[0.3em] text-dorado uppercase">Pase n.º</p>
        <p className="font-serif text-lg leading-tight text-burdeos">{x.codigoPase}</p>
        <span className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] tracking-[0.15em] uppercase ring-1 ${color}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {etiqueta}
        </span>
        <p className="mt-2 text-[11px] leading-snug text-cafe/75">Muestren este código en la entrada.</p>
      </div>
    </div>
  );
}

/* ---------- carta de los novios en un sobre ---------- */

export function SeccionCarta({ d, x }: { d: Datos2; x: Extra }) {
  const [fase, setFase] = useState(0); // 0 cerrado · 1 abriendo · 2 carta visible

  const abrir = () => {
    if (fase) return;
    setFase(1);
    setTimeout(() => setFase(2), 1300);
  };

  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Unas palabras" titulo="Una carta para ti" />

      {fase < 2 && (
        <Aparece retraso={200}>
          <button
            type="button"
            onClick={abrir}
            aria-label="Abrir la carta de los novios"
            className={`relative mx-auto mt-10 block aspect-[7/5] w-full max-w-[340px] transition-all duration-700 [perspective:900px] ${
              fase === 1 ? "translate-y-3" : ""
            }`}
          >
            {/* fondo del sobre */}
            <div className="absolute inset-0 rounded-[6px] bg-[linear-gradient(160deg,#efe2cc,#e3d0b2)] shadow-[0_18px_40px_rgba(90,59,40,.28)]" />
            {/* carta que asoma */}
            <div
              className={`absolute inset-x-[7%] top-[6%] h-[80%] rounded-[3px] bg-[#fffaf2] shadow-sm transition-transform duration-[900ms] delay-300 ease-out ${
                fase === 1 ? "-translate-y-[45%]" : ""
              }`}
            >
              <p className={`${caligrafia.className} mt-[10%] text-center text-3xl text-burdeos`}>Queridos…</p>
            </div>
            {/* solapas laterales e inferior */}
            <div className="absolute inset-0 bg-[#ead9bd] [clip-path:polygon(0_0,52%_55%,0_100%)]" />
            <div className="absolute inset-0 bg-[#ead9bd] [clip-path:polygon(100%_0,48%_55%,100%_100%)]" />
            <div className="absolute inset-0 rounded-b-[6px] bg-[linear-gradient(180deg,#e9d6b8,#e0caa8)] [clip-path:polygon(0_100%,50%_48%,100%_100%)]" />
            {/* solapa superior */}
            <div
              className={`absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-700 ease-in-out [backface-visibility:hidden] ${
                fase === 1 ? "[transform:rotateX(180deg)]" : ""
              }`}
            >
              <div className="h-full w-full bg-[linear-gradient(180deg,#e6d2b1,#dcc39c)] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            </div>
            {/* sello */}
            <div
              className={`absolute top-[46%] left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#a3263b,#6d0f20)] shadow-[0_4px_10px_rgba(80,10,20,.45)] ring-2 ring-[#5a0c1a]/40 transition-opacity duration-300 ${
                fase === 1 ? "opacity-0" : ""
              }`}
            >
              <span className={`${caligrafia.className} text-2xl text-[#f3d68a]`}>
                {d.nombre1[0]}&amp;{d.nombre2[0]}
              </span>
            </div>
          </button>
          <p className={`mt-6 text-center font-serif text-[15px] text-cafe italic transition-opacity ${fase ? "opacity-0" : "pista"}`}>
            Toca el sobre para abrirlo
          </p>
        </Aparece>
      )}

      {fase === 2 && (
        <div className={`revelar mx-auto mt-10 max-w-[360px] rounded-[4px] bg-[#fffaf2] px-7 py-9 shadow-[0_18px_40px_rgba(90,59,40,.22)] ring-1 ring-dorado/30`}>
          <p className="font-serif text-[17px] text-burdeos italic">{x.carta!.saludo}</p>
          {x.carta!.parrafos.map((p, i) => (
            <p key={i} className="mt-4 font-serif text-[16px] leading-relaxed text-cafe">
              {p}
            </p>
          ))}
          <p className="mt-6 text-right font-serif text-[15px] text-cafe italic">{x.carta!.firma},</p>
          <p className={`${caligrafia.className} mt-1 text-right text-4xl text-burdeos`}>
            {d.nombre1} &amp; {d.nombre2}
          </p>
        </div>
      )}
    </section>
  );
}

/* ---------- itinerario ---------- */

function Icono({ tipo }: { tipo: NonNullable<Extra["itinerario"]>[number]["icono"] }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
      {tipo === "anillos" && (
        <>
          <circle cx="12.5" cy="18" r="7" {...p} />
          <circle cx="19.5" cy="18" r="7" {...p} />
          <path d="M17 7l2.5-3 2.5 3-2.5 2z" {...p} />
        </>
      )}
      {tipo === "copas" && (
        <>
          <path d="M7 5h7l-1 7a2.5 2.5 0 0 1-5 0zM10.5 14.5V25M7.5 25h6" {...p} />
          <path d="M18 5h7l-1 7a2.5 2.5 0 0 1-5 0zM21.5 14.5V25M18.5 25h6" {...p} />
        </>
      )}
      {tipo === "cena" && (
        <>
          <circle cx="16" cy="16" r="8" {...p} />
          <circle cx="16" cy="16" r="5" {...p} />
          <path d="M4 7v6a1.5 1.5 0 0 0 3 0V7M5.5 14v11M27 7c-2 1-2.5 4-2.5 7h2.5v11" {...p} />
        </>
      )}
      {tipo === "baile" && <path d="M16 26s-10-6-10-13a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13z" {...p} />}
      {tipo === "musica" && (
        <>
          <path d="M12 23V8l13-3v15" {...p} />
          <circle cx="9" cy="23" r="3" {...p} />
          <circle cx="22" cy="20" r="3" {...p} />
        </>
      )}
      {tipo === "bengalas" && (
        <>
          <path d="M16 4v6M16 22v6M4 16h6M22 16h6M7.5 7.5l4 4M20.5 20.5l4 4M24.5 7.5l-4 4M11.5 20.5l-4 4" {...p} />
          <circle cx="16" cy="16" r="2" {...p} />
        </>
      )}
    </svg>
  );
}

export function SeccionItinerario({ x }: { x: Extra }) {
  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="El gran día" titulo="Itinerario" />
      <div className="relative mx-auto mt-10 max-w-[340px]">
        <div className="absolute top-2 bottom-2 left-[27px] w-px bg-gradient-to-b from-dorado/0 via-dorado/70 to-dorado/0" />
        {x.itinerario!.map((p, i) => (
          <Aparece key={p.hora} retraso={i * 120}>
            <div className="relative flex items-center gap-5 py-3">
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fbf7f0] text-burdeos shadow-[0_6px_16px_rgba(90,59,40,.18)] ring-1 ring-dorado/50">
                <Icono tipo={p.icono} />
              </div>
              <div>
                <p className="font-serif text-[15px] tracking-[0.2em] text-dorado">{p.hora} h</p>
                <p className="font-serif text-xl leading-tight text-burdeos">{p.titulo}</p>
                <p className="text-[13px] text-cafe/80">{p.detalle}</p>
              </div>
            </div>
          </Aparece>
        ))}
      </div>
    </section>
  );
}

/* ---------- hoteles ---------- */

export function SeccionHoteles({ x }: { x: Extra }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Si vienes de lejos" titulo="Dónde quedarse" />
      <div className="mt-10 space-y-7">
        {x.hoteles!.map((h, i) => (
          <Aparece key={h.nombre} retraso={i * 150}>
            <article className={`overflow-hidden ${tarjeta}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.foto} alt={h.nombre} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <div className="px-6 pt-5 pb-6 text-center">
                <p className="font-serif text-xl text-burdeos">{h.nombre}</p>
                <p className="mt-1 text-[13px] text-cafe/80">{h.detalle}</p>
                <p className="mt-1 text-[13px] text-cafe">{h.distancia}</p>
                <div className="mt-5 flex justify-center gap-3">
                  <a href={h.reservar} target="_blank" rel="noopener noreferrer" className={btn}>
                    Reservar
                  </a>
                  <a href={h.mapa} target="_blank" rel="noopener noreferrer" className={btn2}>
                    Ver mapa
                  </a>
                </div>
              </div>
            </article>
          </Aparece>
        ))}
      </div>
      {x.codigoHotel && (
      <Aparece>
        <div className="mx-auto mt-8 max-w-[340px] rounded-2xl border border-dashed border-dorado/70 bg-white/50 px-5 py-4 text-center">
          <p className="text-[12px] text-cafe">Mencionen nuestro código para una tarifa especial</p>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(x.codigoHotel ?? "").catch(() => {});
              setCopiado(true);
              setTimeout(() => setCopiado(false), 1800);
            }}
            className="mt-2 font-serif text-2xl tracking-[0.2em] text-burdeos"
          >
            {x.codigoHotel}
          </button>
          <p className="h-4 text-[10px] tracking-[0.2em] text-dorado uppercase">{copiado ? "¡Copiado!" : "Toca para copiar"}</p>
        </div>
      </Aparece>
      )}
    </section>
  );
}

/* ---------- vestimenta ---------- */

export function SeccionVestimenta({ x }: { x: Extra }) {
  const v = x.vestimenta!;
  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Código de vestimenta" titulo={v.codigo} />
      <Aparece retraso={150}>
        <div className={`mx-auto mt-10 max-w-[360px] overflow-hidden ${tarjeta}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.imagen} alt="Ilustración del código de vestimenta" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          <div className="px-6 pt-5 pb-7 text-center">
            <p className="font-serif text-[16px] leading-relaxed text-cafe">{v.detalle}</p>
            <p className="mt-5 text-[10px] tracking-[0.35em] text-dorado uppercase">Colores sugeridos</p>
            <div className="mt-3 flex justify-center gap-3">
              {v.colores.map((c) => (
                <div key={c.nombre} className="flex w-12 flex-col items-center">
                  <span className="h-9 w-9 rounded-full shadow-[0_3px_8px_rgba(0,0,0,.2)] ring-2 ring-white" style={{ background: c.hex }} />
                  <span className="mt-1.5 text-[9px] leading-tight text-cafe/80">{c.nombre}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[12px] text-cafe/80 italic">{v.reservado}</p>
          </div>
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- nuestras personas ---------- */

export function SeccionPersonas({ x }: { x: Extra }) {
  return (
    <section className="px-5 py-16">
      <Titulo antetitulo="Quienes nos acompañan" titulo="Nuestras personas" />
      <div className={`mt-10 grid grid-cols-3 gap-2 px-3 pt-6 pb-5 ${tarjeta}`}>
        {x.personas!.map((p, i) => (
          <Aparece key={p.rol} retraso={i * 150} className="text-center">
            <div className="mx-auto aspect-square w-full max-w-[96px] rounded-full bg-[conic-gradient(from_200deg,#f6e3a8,#c9a24a,#fff4cf,#b98a2c,#f6e3a8)] p-[3px] shadow-[0_8px_20px_rgba(90,59,40,.25)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.foto} alt={p.nombres} loading="lazy" className="h-full w-full rounded-full object-cover ring-2 ring-marfil" />
            </div>
            <p className="mt-3 text-[9px] leading-snug tracking-[0.2em] text-dorado uppercase">{p.rol}</p>
            <p className={`${caligrafia.className} mt-1 text-[20px] leading-[1.05] text-burdeos`}>{p.nombres}</p>
          </Aparece>
        ))}
      </div>
    </section>
  );
}

/* ---------- galería con visor ---------- */

function Visor({ fotos, i, cerrar, mover }: { fotos: string[]; i: number; cerrar: () => void; mover: (n: number) => void }) {
  const inicio = useRef(0);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={cerrar}
      onTouchStart={(e) => (inicio.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - inicio.current;
        if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={fotos[i]} alt="" className="fundido max-h-[88vh] max-w-[94vw] rounded-md object-contain" onClick={(e) => e.stopPropagation()} />
      <button type="button" aria-label="Cerrar" className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/15 text-2xl text-white">
        ×
      </button>
      <button
        type="button"
        aria-label="Anterior"
        className="absolute left-2 h-11 w-11 rounded-full bg-white/15 text-2xl text-white"
        onClick={(e) => {
          e.stopPropagation();
          mover(-1);
        }}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Siguiente"
        className="absolute right-2 h-11 w-11 rounded-full bg-white/15 text-2xl text-white"
        onClick={(e) => {
          e.stopPropagation();
          mover(1);
        }}
      >
        ›
      </button>
      <p className="absolute bottom-5 text-[11px] tracking-[0.3em] text-white/70">
        {i + 1} / {fotos.length}
      </p>
    </div>
  );
}

function useVisor(fotos: string[]) {
  const [abierta, setAbierta] = useState<number | null>(null);
  const visor =
    abierta === null ? null : (
      <Visor
        fotos={fotos}
        i={abierta}
        cerrar={() => setAbierta(null)}
        mover={(n) => setAbierta((v) => ((v ?? 0) + n + fotos.length) % fotos.length)}
      />
    );
  return { abrir: setAbierta, visor };
}

export function SeccionGaleria({ x }: { x: Extra }) {
  const { abrir, visor } = useVisor(x.galeria!);
  return (
    <section className="py-16">
      <div className="px-6">
        <Titulo antetitulo="Nuestra historia" titulo="Momentos juntos" />
      </div>
      <Aparece retraso={150}>
        <div className="mt-10 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-[11%] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {x.galeria!.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => abrir(i)}
              className={`w-[78%] shrink-0 snap-center overflow-hidden rounded-[18px] bg-white p-2 shadow-[0_14px_30px_rgba(90,59,40,.22)] ${
                i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f} alt={`Foto ${i + 1} de la pareja`} loading="lazy" className="h-auto max-h-[460px] w-full rounded-[12px] object-cover" />
            </button>
          ))}
        </div>
      </Aparece>
      <p className="mt-3 text-center text-[11px] tracking-[0.3em] text-cafe/70 uppercase">Desliza para ver más</p>
      {visor}
    </section>
  );
}

/* ---------- trivia (opcional) ---------- */

export function SeccionTrivia({ x }: { x: Extra }) {
  const preguntas = x.trivia ?? [];
  const [paso, setPaso] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  const [aciertos, setAciertos] = useState(0);
  if (!preguntas.length) return null;
  const fin = paso >= preguntas.length;
  const q = preguntas[Math.min(paso, preguntas.length - 1)];

  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="¿Cuánto nos conoces?" titulo="Trivia de los novios" />
      <Aparece retraso={150}>
        <div className={`mx-auto mt-10 max-w-[360px] px-6 py-7 text-center ${tarjeta}`}>
          {!fin ? (
            <>
              <p className="text-[10px] tracking-[0.35em] text-dorado uppercase">
                Pregunta {paso + 1} de {preguntas.length}
              </p>
              <p className="mt-3 font-serif text-[21px] leading-snug text-burdeos">{q.pregunta}</p>
              <div className="mt-5 space-y-2.5">
                {q.opciones.map((o, i) => {
                  const marcada = elegida !== null;
                  const estilo = !marcada
                    ? "bg-white/70 ring-dorado/40 text-cafe"
                    : i === q.correcta
                      ? "bg-[#6b7044] text-white ring-[#6b7044]"
                      : i === elegida
                        ? "bg-burdeos/85 text-white ring-burdeos"
                        : "bg-white/50 text-cafe/50 ring-dorado/20";
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={marcada}
                      onClick={() => {
                        setElegida(i);
                        if (i === q.correcta) setAciertos((n) => n + 1);
                      }}
                      className={`w-full rounded-full px-4 py-3 font-serif text-[16px] ring-1 transition ${estilo}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
              {elegida !== null && (
                <div className="revelar">
                  <p className="mt-4 text-[14px] leading-relaxed text-cafe italic">{q.dato}</p>
                  <button
                    type="button"
                    className={`${btn} mt-5`}
                    onClick={() => {
                      setElegida(null);
                      setPaso((p) => p + 1);
                    }}
                  >
                    {paso + 1 < preguntas.length ? "Siguiente" : "Ver resultado"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="revelar">
              <p className={`${caligrafia.className} text-5xl text-burdeos`}>
                {aciertos === preguntas.length ? "¡Perfecto!" : aciertos ? "¡Muy bien!" : "¡Casi!"}
              </p>
              <p className="mt-3 font-serif text-lg text-cafe">
                Acertaste {aciertos} de {preguntas.length}
              </p>
              <button
                type="button"
                className={`${btn2} mt-5`}
                onClick={() => {
                  setPaso(0);
                  setAciertos(0);
                }}
              >
                Jugar otra vez
              </button>
            </div>
          )}
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- mesa de regalos ---------- */

export function SeccionRegalos({ x }: { x: Extra }) {
  const [verBanco, setVerBanco] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const texto = x.regalos!.banco.map((b) => `${b.etiqueta}: ${b.valor}`).join("\n");
  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Mesa de regalos" titulo="Un detalle para nosotros" />
      <Aparece retraso={150}>
        <div className={`mx-auto mt-10 max-w-[360px] px-6 py-7 text-center ${tarjeta}`}>
          <svg viewBox="0 0 48 48" className="mx-auto h-12 w-12 text-dorado" aria-hidden="true">
            <path
              d="M8 20h32v22H8zM5 13h38v7H5zM24 13v29M24 13c-3-7-12-8-12-3s9 3 12 3c3 0 12 2 12-3s-9-4-12 3z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <p className="mt-4 font-serif text-[16px] leading-relaxed text-cafe">{x.regalos!.texto}</p>
          <div className="mt-6 space-y-2.5">
            {x.regalos!.tiendas.map((t) => (
              <a key={t.nombre} href={t.url} target="_blank" rel="noopener noreferrer" className={`${btn2} w-full`}>
                {t.nombre}
              </a>
            ))}
            <button type="button" onClick={() => setVerBanco((v) => !v)} className={`${btn} w-full`}>
              {verBanco ? "Ocultar datos" : "Transferencia"}
            </button>
          </div>
          <div className={`grid transition-all duration-500 ${verBanco ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="overflow-hidden">
              <dl className="mt-5 space-y-1.5 rounded-xl bg-white/70 px-4 py-4 text-left text-[14px] ring-1 ring-dorado/30">
                {x.regalos!.banco.map((b) => (
                  <div key={b.etiqueta} className="flex justify-between gap-3">
                    <dt className="text-cafe/70">{b.etiqueta}</dt>
                    <dd className="text-right font-medium text-cafe">{b.valor}</dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                className="mt-3 text-[11px] tracking-[0.2em] text-burdeos uppercase underline-offset-4 hover:underline"
                onClick={() => {
                  navigator.clipboard?.writeText(texto).catch(() => {});
                  setCopiado(true);
                  setTimeout(() => setCopiado(false), 1800);
                }}
              >
                {copiado ? "¡Datos copiados!" : "Copiar datos"}
              </button>
            </div>
          </div>
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- hashtag ---------- */

export function SeccionHashtag({ x }: { x: Extra }) {
  const etiqueta = x.hashtag!.replace("#", "").toLowerCase();
  return (
    <section className="px-6 py-16 text-center">
      <Titulo antetitulo="Compartan sus fotos" titulo="Nuestro hashtag" />
      <Aparece retraso={150}>
        <p className="oro-brillante mt-8 font-serif text-[30px] font-medium tracking-wide">{x.hashtag!}</p>
        <p className="mx-auto mt-3 max-w-[300px] text-[14px] text-cafe/85">
          Usen nuestro hashtag en sus publicaciones para que podamos revivir el día a través de sus ojos.
        </p>
        <a
          href={`https://www.instagram.com/explore/tags/${etiqueta}/`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} mt-6 bg-[linear-gradient(45deg,#7a1426,#a83a52,#c9a24a)]`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
          </svg>
          Ver en Instagram
        </a>
      </Aparece>
    </section>
  );
}

/* ---------- video de los novios ---------- */

export function SeccionVideo({ x }: { x: Extra }) {
  const esYouTube = /youtube|youtu\.be/i.test(x.video!.url);
  return (
    <section className="px-5 py-16">
      <Titulo antetitulo="Un pequeño adelanto" titulo="Nuestro video" />
      <Aparece retraso={150}>
        <a
          href={x.video!.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver nuestro video en ${x.video!.plataforma}`}
          className="group relative mx-auto mt-10 block overflow-hidden rounded-[18px] bg-black shadow-[0_16px_40px_rgba(90,59,40,.3)] ring-1 ring-dorado/40"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={x.video!.poster} alt="" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-black/25" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-burdeos" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </a>
      </Aparece>
      <Aparece retraso={250}>
        <div className="mt-6 text-center">
          <a href={x.video!.url} target="_blank" rel="noopener noreferrer" className={btn}>
            {esYouTube ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
            Ver en {x.video!.plataforma}
          </a>
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- playlist ---------- */

export function SeccionPlaylist({ x }: { x: Extra }) {
  return (
    <section className="px-6 py-14 text-center">
      <Aparece>
        <div className={`mx-auto max-w-[360px] px-6 py-8 ${tarjeta}`}>
          <svg viewBox="0 0 48 48" className="mx-auto h-12 w-12 text-burdeos" aria-hidden="true">
            <path d="M18 36V12l20-5v24" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="13" cy="36" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="33" cy="31" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <p className={`${caligrafia.className} mt-3 text-4xl text-burdeos`}>¿Qué canción no puede faltar?</p>
          <p className="mt-3 text-[14px] text-cafe/85">Ayúdennos a armar la música de la fiesta: escuchen la lista y sumen sus favoritas.</p>
          <a href={x.playlist} target="_blank" rel="noopener noreferrer" className={`${btn} mt-6`}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.3-1.8-8.8-1a.6.6 0 1 1-.3-1.2c3.8-.9 7.1-.5 9.8 1.1.3.2.4.6.2.9zm1.2-2.7a.8.8 0 0 1-1 .3c-2.7-1.7-6.9-2.2-10.1-1.2a.8.8 0 0 1-.5-1.5c3.7-1.1 8.3-.6 11.4 1.4.4.2.5.7.2 1zm.1-2.8C14.7 9 9.4 8.8 6.3 9.7a.9.9 0 1 1-.5-1.8c3.5-1.1 9.4-.9 13.1 1.3a.9.9 0 0 1-1 1.7z" />
            </svg>
            Abrir la playlist
          </a>
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- confirmación ---------- */

export function SeccionConfirmar({ d, invitado }: { d: Datos2; invitado: string }) {
  const [estado, guardarEstado] = useEstadoPase(d.slug);
  const [asiste, setAsiste] = useState(true);
  // Mientras no lo editen, el nombre es el del invitado del enlace.
  const [nombreEditado, setNombre] = useState<string | null>(null);
  const nombre = nombreEditado ?? invitado;
  const [personas, setPersonas] = useState(d.personas);
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [listo, setListo] = useState(false);


  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (nombre.trim().length < 2) return setError("Escriban su nombre, por favor.");
    setEnviando(true);
    try {
      const r = await fetch("/api/confirmar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitacion: d.slug, nombre, asiste, personas: asiste ? personas : 0, mensaje }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      guardarEstado(asiste ? "confirmado" : "no-asiste");
      setListo(true);
    } catch (err) {
      setError((err as Error).message || "No pudimos guardar. Intenten de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  const yaRespondio = listo || estado !== "pendiente";

  return (
    <section id="confirmar" className="px-6 py-16">
      <Titulo antetitulo="Confirmación" titulo="¿Nos acompañas?" />
      <Aparece retraso={150}>
        <div className={`mx-auto mt-10 max-w-[360px] px-6 py-7 ${tarjeta}`}>
          {yaRespondio ? (
            <div className="revelar py-4 text-center">
              <p className={`${caligrafia.className} text-5xl text-burdeos`}>
                {estado === "no-asiste" ? "Te extrañaremos" : "¡Gracias!"}
              </p>
              <p className="mt-3 font-serif text-[16px] leading-relaxed text-cafe">
                {estado === "no-asiste"
                  ? "Gracias por avisarnos. Los tendremos presentes ese día."
                  : "Recibimos su confirmación. Su pase ya aparece como confirmado."}
              </p>
              <button
                type="button"
                className="mt-5 text-[11px] tracking-[0.2em] text-burdeos/80 uppercase underline-offset-4 hover:underline"
                onClick={() => {
                  guardarEstado("pendiente");
                  setListo(false);
                }}
              >
                Cambiar respuesta
              </button>
            </div>
          ) : (
            <form onSubmit={enviar} className="space-y-5">
              {/* interruptor */}
              <div className="relative grid grid-cols-2 rounded-full bg-white/70 p-1 ring-1 ring-dorado/40">
                <span
                  className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-burdeos shadow-md transition-transform duration-300 ${
                    asiste ? "translate-x-full" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setAsiste(false)}
                  className={`relative z-10 py-2.5 text-[12px] tracking-[0.12em] uppercase transition-colors ${asiste ? "text-cafe" : "text-marfil"}`}
                >
                  No podré
                </button>
                <button
                  type="button"
                  onClick={() => setAsiste(true)}
                  className={`relative z-10 py-2.5 text-[12px] tracking-[0.12em] uppercase transition-colors ${asiste ? "text-marfil" : "text-cafe"}`}
                >
                  Sí, asistiré
                </button>
              </div>

              <label className="block">
                <span className="text-[10px] tracking-[0.3em] text-dorado uppercase">Nombre</span>
                <input
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  maxLength={120}
                  className="mt-1 w-full rounded-xl border border-dorado/40 bg-white/80 px-4 py-3 font-serif text-[16px] text-cafe outline-none focus:border-burdeos"
                />
              </label>

              {asiste && (
                <div>
                  <span className="text-[10px] tracking-[0.3em] text-dorado uppercase">Personas</span>
                  <div className="mt-1 flex items-center justify-between rounded-xl border border-dorado/40 bg-white/80 px-2 py-1.5">
                    <button
                      type="button"
                      aria-label="Menos personas"
                      onClick={() => setPersonas((p) => Math.max(1, p - 1))}
                      className="h-9 w-9 rounded-full text-xl text-burdeos"
                    >
                      −
                    </button>
                    <span className="font-serif text-xl text-cafe">{personas}</span>
                    <button
                      type="button"
                      aria-label="Más personas"
                      onClick={() => setPersonas((p) => Math.min(d.personas, p + 1))}
                      className="h-9 w-9 rounded-full text-xl text-burdeos"
                    >
                      +
                    </button>
                  </div>
                  <p className="mt-1 text-[11px] text-cafe/70">Su pase es para {d.personas} personas.</p>
                </div>
              )}

              <label className="block">
                <span className="text-[10px] tracking-[0.3em] text-dorado uppercase">Mensaje para los novios (opcional)</span>
                <textarea
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  maxLength={600}
                  rows={3}
                  className="mt-1 w-full resize-none rounded-xl border border-dorado/40 bg-white/80 px-4 py-3 font-serif text-[16px] text-cafe outline-none focus:border-burdeos"
                />
              </label>

              {error && <p className="text-center text-[13px] text-burdeos">{error}</p>}

              <button type="submit" disabled={enviando} className={`${btn} w-full py-3.5 disabled:opacity-60`}>
                {enviando ? "Enviando…" : "Enviar respuesta"}
              </button>
            </form>
          )}
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- fotos de la fiesta ---------- */

export function SeccionFiesta({ x }: { x: Extra }) {
  const [propias, setPropias] = useState<string[]>([]);
  const fotos = [...propias, ...(x.fiesta ?? [])];
  const { abrir, visor } = useVisor(fotos);
  return (
    <section className="px-5 py-16">
      <Titulo antetitulo="Después del gran día" titulo="Fotos de la fiesta" />
      <Aparece retraso={150}>
        <div className="mt-10 grid grid-cols-2 gap-2.5">
          {fotos.slice(0, 6).map((f, i, arr) => {
            const ancha = i === 0 || (i === arr.length - 1 && arr.length % 2 === 0);
            return (
            <button
              key={f}
              type="button"
              onClick={() => abrir(i)}
              className={`overflow-hidden rounded-[14px] shadow-[0_8px_20px_rgba(90,59,40,.2)] ${ancha ? "col-span-2" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f} alt="" loading="lazy" className={`w-full object-cover ${ancha ? "aspect-[4/3]" : "aspect-square"}`} />
            </button>
            );
          })}
        </div>
        <div className="mt-6 text-center">
          <label className={`${btn} cursor-pointer`}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            Subir mis fotos
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                const nuevas = Array.from(e.target.files ?? []).map((f) => URL.createObjectURL(f));
                setPropias((p) => [...nuevas, ...p]);
              }}
            />
          </label>
          <p className="mx-auto mt-3 max-w-[300px] text-[11px] text-cafe/70 italic">
            En esta prueba las fotos solo se ven en tu teléfono. En la invitación final se guardan en un álbum para todos.
          </p>
        </div>
      </Aparece>
      {visor}
    </section>
  );
}

/* ---------- ¿alguna duda? ---------- */

function IconoWhatsapp() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3z" />
    </svg>
  );
}

export function SeccionDudas({ d, x }: { d: Datos2; x: Extra }) {
  return (
    <section className="px-6 py-16 text-center">
      <Titulo antetitulo="Estamos para ayudarte" titulo="¿Alguna duda?" />
      <Aparece retraso={150}>
        <p className="mx-auto mt-6 max-w-[300px] text-[14px] text-cafe/85">Escríbenos directamente y te responderemos lo antes posible.</p>
        <div className="mt-6 flex flex-col items-center gap-3">
          {x.contactos!.map((c) => (
            <a
              key={c.nombre}
              href={`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`Hola ${c.nombre}, tengo una duda sobre la boda de ${d.nombre1} y ${d.nombre2}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} w-[240px]`}
            >
              <IconoWhatsapp />
              Escribir a {c.nombre}
            </a>
          ))}
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- ¡gracias! + ¿quieres la tuya? ---------- */

export function SeccionGracias({ d, x }: { d: Datos2; x: Extra }) {
  return (
    <section className="px-6 pt-16 pb-10 text-center">
      <Aparece>
        <div className="mx-auto h-40 w-40 rounded-full bg-[conic-gradient(from_200deg,#f6e3a8,#c9a24a,#fff4cf,#b98a2c,#f6e3a8)] p-[3px] shadow-[0_12px_30px_rgba(90,59,40,.3)]">
          {x.galeria?.[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={x.galeria![0]} alt={`${d.nombre1} y ${d.nombre2}`} loading="lazy" className="h-full w-full rounded-full object-cover ring-2 ring-marfil" />
          ) : (
            <span className={`${caligrafia.className} flex h-full w-full items-center justify-center rounded-full bg-marfil text-6xl text-burdeos`}>
              {d.nombre1[0]}&amp;{d.nombre2[0]}
            </span>
          )}
        </div>
        <p className={`${caligrafia.className} mt-6 text-7xl text-burdeos`}>¡Gracias!</p>
        <p className="mx-auto mt-3 max-w-[300px] font-serif text-[17px] leading-relaxed text-cafe">
          Por ser parte de nuestra historia. Nos vemos el {d.fechaLarga.toLowerCase()}.
        </p>
        <p className={`${caligrafia.className} mt-4 text-4xl text-dorado`}>
          {d.nombre1} &amp; {d.nombre2}
        </p>
      </Aparece>

      <Aparece retraso={200}>
        <div className="mx-auto mt-14 max-w-[360px] rounded-[22px] bg-[linear-gradient(160deg,#7a1426,#4e0b18)] px-6 py-8 text-marfil shadow-[0_18px_40px_rgba(78,11,24,.4)]">
          <Ornamento />
          <p className="mt-4 text-[10px] tracking-[0.4em] text-[#e9cf8a] uppercase">Boda Inolvidable</p>
          <p className={`${caligrafia.className} mt-2 text-5xl text-[#f3d68a]`}>¿Quieres la tuya?</p>
          <p className="mt-3 text-[14px] leading-relaxed text-marfil/85">
            Creamos invitaciones digitales como esta, con sus fotos, su historia y su música.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <a
              href={`https://wa.me/${x.negocioWhatsapp}?text=${encodeURIComponent("Hola, vi una invitación de Boda Inolvidable y quiero una para mi boda.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-[250px] items-center justify-center gap-2 rounded-full bg-[#f3d68a] px-6 py-3 text-[11px] tracking-[0.22em] text-burdeos uppercase shadow-md"
            >
              <IconoWhatsapp />
              Escríbenos
            </a>
            <a
              href="https://bodainolvidable.com"
              className="inline-flex w-[250px] items-center justify-center rounded-full border border-[#f3d68a]/70 px-6 py-3 text-[11px] tracking-[0.22em] text-[#f3d68a] uppercase"
            >
              bodainolvidable.com
            </a>
          </div>
        </div>
      </Aparece>
    </section>
  );
}

/* ---------- música de fondo ---------- */

export function MusicaFondo({ audio, visible }: { audio: React.RefObject<HTMLAudioElement | null>; visible: boolean }) {
  const [sonando, setSonando] = useState(false);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const on = () => setSonando(true);
    const off = () => setSonando(false);
    a.addEventListener("play", on);
    a.addEventListener("pause", off);
    // Si suena otro audio o video con sonido (mensaje de voz, video), se pausa la música.
    const otro = (e: Event) => {
      const m = e.target as HTMLMediaElement;
      if (m !== a && !m.muted) a.pause();
    };
    document.addEventListener("play", otro, true);
    return () => {
      a.removeEventListener("play", on);
      a.removeEventListener("pause", off);
      document.removeEventListener("play", otro, true);
    };
  }, [audio]);

  if (!visible) return null;
  return (
    <button
      type="button"
      aria-label={sonando ? "Pausar música" : "Reproducir música"}
      onClick={() => {
        const a = audio.current;
        if (!a) return;
        if (a.paused) a.play().catch(() => {});
        else a.pause();
      }}
      className="fundido fixed right-[max(1rem,calc(50vw-240px+1rem))] bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-burdeos/90 text-[#f3d68a] shadow-[0_6px_18px_rgba(78,11,24,.45)] ring-1 ring-[#f3d68a]/50 backdrop-blur"
    >
      {sonando ? (
        <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
          <span className="ecualizador h-full w-[3px] rounded-full bg-current" />
          <span className="ecualizador h-full w-[3px] rounded-full bg-current [animation-delay:.2s]" />
          <span className="ecualizador h-full w-[3px] rounded-full bg-current [animation-delay:.4s]" />
        </span>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M9 18V6l11-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="17.5" cy="16" r="2.5" />
          <path d="M3 3l18 18" />
        </svg>
      )}
    </button>
  );
}
