"use client";

import { useEffect, useRef, useState } from "react";
import type { DatosInvitacion } from "./datos";
import { Sello } from "./Sello";
import { CuentaRegresiva } from "./CuentaRegresiva";
import { Rasca } from "./Rasca";
import { Confirmar } from "./Confirmar";

type Etapa = "sellado" | "rompiendo" | "a" | "b" | "nombres";

function Divisor() {
  return (
    <div className="my-8 flex items-center justify-center gap-3 text-dorado" aria-hidden="true">
      <span className="h-px w-16 bg-dorado/60" />
      <span className="text-xs">◆</span>
      <span className="h-px w-16 bg-dorado/60" />
    </div>
  );
}

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="px-6 py-10 text-center">
      <h2 className="font-serif text-4xl font-medium text-burdeos">{titulo}</h2>
      <Divisor />
      {children}
    </section>
  );
}

export function Invitacion({ d }: { d: DatosInvitacion }) {
  const [etapa, setEtapa] = useState<Etapa>("sellado");
  const vA = useRef<HTMLVideoElement>(null);
  const vB = useRef<HTMLVideoElement>(null);

  // Sin desplazamiento hasta que aparecen los nombres.
  useEffect(() => {
    document.documentElement.style.overflow = etapa === "nombres" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [etapa]);

  function tocarSello() {
    if (etapa !== "sellado") return;
    setEtapa("rompiendo");
    // Los videos van sin sonido: el celular permite reproducirlos solos.
    setTimeout(() => {
      setEtapa("a");
      vA.current?.play().catch(() => setEtapa("nombres"));
    }, 700);
  }

  function finA() {
    setEtapa("b");
    vB.current?.play().catch(() => setEtapa("nombres"));
  }

  const fecha = new Date(d.fechaISO);

  return (
    <div className="mx-auto max-w-[480px] bg-marfil shadow-[0_0_60px_rgba(0,0,0,.25)]">
      {/* ---------- Apertura ---------- */}
      <div className="escenario">
        <div className="escena" style={{ containerType: "inline-size" }}>
          <video
            ref={vB}
            src={d.medios.aperturaB}
            muted
            playsInline
            preload="auto"
            onEnded={() => setEtapa("nombres")}
            className={`transition-opacity duration-500 ${etapa === "b" || etapa === "nombres" ? "opacity-100" : "opacity-0"}`}
          />
          <video
            ref={vA}
            src={d.medios.aperturaA}
            poster={d.medios.sobre}
            muted
            playsInline
            preload="auto"
            onEnded={finA}
            className={`transition-opacity duration-500 ${etapa === "b" || etapa === "nombres" ? "opacity-0" : "opacity-100"}`}
          />

          {(etapa === "sellado" || etapa === "rompiendo") && (
            <Sello iniciales={d.iniciales} roto={etapa === "rompiendo"} onTocar={tocarSello} />
          )}

          {etapa === "nombres" && (
            // velo marfil dentro del marco dorado de la tarjeta (zona del video: x 24–75 %, y 31–73 %)
            <div
              className="fundido absolute top-[33%] left-[25.5%] h-[39%] w-[48%] bg-[radial-gradient(ellipse_closest-side,rgba(250,245,236,.95)_62%,rgba(250,245,236,0))]"
              aria-hidden="true"
            />
          )}
          {etapa === "nombres" && (
            <div className="absolute top-[55%] left-[49.4%] w-[37%] -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="fundido text-[2.9cqw] leading-snug text-cafe">{d.frase}</p>
              <p className="fundido mt-[4cqw] font-serif text-[11cqw] leading-none text-burdeos italic [animation-delay:.4s]">
                {d.nombre1}
              </p>
              <p className="fundido my-[1cqw] font-serif text-[6cqw] text-dorado italic [animation-delay:.8s]">&amp;</p>
              <p className="fundido font-serif text-[11cqw] leading-none text-burdeos italic [animation-delay:1.2s]">
                {d.nombre2}
              </p>
              <p className="fundido mt-[5cqw] text-[2.6cqw] tracking-[0.1em] text-cafe uppercase [animation-delay:1.8s]">
                {d.fechaTexto}
              </p>
            </div>
          )}
        </div>

        {etapa === "sellado" && (
          <p className="pista absolute bottom-[9svh] left-0 w-full text-center text-sm tracking-[0.3em] text-perla uppercase drop-shadow">
            Toquen el sello
          </p>
        )}
        {etapa === "nombres" && (
          <p className="pista absolute bottom-[4svh] left-0 w-full text-center text-xs tracking-[0.3em] text-cafe uppercase [animation-delay:2.6s]">
            Deslicen hacia arriba ↑
          </p>
        )}
      </div>

      {/* ---------- Contenido ---------- */}
      <div className="papel">
        <Seccion titulo="Faltan">
          <CuentaRegresiva fechaISO={d.fechaISO} />
          <p className="mt-4 font-serif text-xl text-cafe italic">para el gran día</p>
        </Seccion>

        <section className="px-6 pb-6">
          <Rasca foto={d.fotoRasca} texto={`${d.nombre1} & ${d.nombre2}`} />
        </section>

        <Seccion titulo="Ceremonia y celebración">
          <div className="space-y-5">
            {d.lugares.map((l) => (
              <div key={l.titulo} className="rounded-2xl border border-dorado/40 bg-perla/80 px-6 py-7">
                <p className="text-xs font-medium tracking-[0.25em] text-dorado uppercase">
                  {l.titulo} · {l.hora}
                </p>
                <p className="mt-2 font-serif text-2xl text-burdeos">{l.nombre}</p>
                <p className="mt-1 text-sm">{l.direccion}</p>
                <a
                  href={l.mapa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-full border border-burdeos px-6 py-2 text-xs tracking-[0.2em] text-burdeos uppercase"
                >
                  Cómo llegar
                </a>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion titulo="Programa">
          <ol className="mx-auto max-w-xs space-y-3">
            {d.programa.map((p) => (
              <li key={p.hora} className="flex items-baseline justify-between border-b border-champan pb-2">
                <span className="font-serif text-2xl text-burdeos">{p.hora}</span>
                <span>{p.texto}</span>
              </li>
            ))}
          </ol>
        </Seccion>

        <Seccion titulo="Vestimenta">
          <p>{d.vestimenta}</p>
        </Seccion>

        <section className="px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={d.fotoHistoria} alt="" className="w-full rounded-2xl object-cover" loading="lazy" />
        </section>

        <Seccion titulo="Regalos">
          <p>{d.regalos}</p>
        </Seccion>

        <Seccion titulo="Confirmen su asistencia">
          <Confirmar invitacion={d.slug} antesDe={d.confirmarAntesDe} />
        </Seccion>

        <footer className="px-6 pt-6 pb-12 text-center">
          <p className="font-serif text-4xl text-burdeos italic">
            {d.nombre1} &amp; {d.nombre2}
          </p>
          <p className="mt-2 text-xs tracking-[0.25em] uppercase">
            {fecha.toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })} · {d.ciudad}
          </p>
          <a
            href="https://bodainolvidable.com"
            className="mt-12 inline-block text-[11px] tracking-wide text-cafe/70 underline-offset-4 hover:underline"
          >
            Invitación creada por Boda Inolvidable · ¿Se casan? Pidan su descuento
          </a>
        </footer>
      </div>
    </div>
  );
}
