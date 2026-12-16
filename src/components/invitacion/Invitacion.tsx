"use client";

import { useEffect, useState } from "react";
import type { DatosInvitacion } from "./datos";
import { AperturaCuadros } from "./AperturaCuadros";
import { CuentaRegresiva } from "./CuentaRegresiva";
import { Rasca } from "./Rasca";
import { Confirmar } from "./Confirmar";

type Etapa = "cerrada" | "abierta";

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
  const [etapa, setEtapa] = useState<Etapa>("cerrada");

  // Sin desplazamiento hasta que se abre la invitación.
  useEffect(() => {
    document.documentElement.style.overflow = etapa === "abierta" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [etapa]);

  const fecha = new Date(d.fechaISO);

  return (
    <div className="mx-auto max-w-[480px] bg-marfil shadow-[0_0_60px_rgba(0,0,0,.25)]">
      {/* ---------- Apertura (secuencia de cuadros + luz dorada) ---------- */}
      <div className="escenario">
        <div className="escena" style={{ containerType: "inline-size" }}>
          <AperturaCuadros
            carpeta={d.medios.apertura}
            cuadros={d.medios.cuadros}
            fps={24}
            zona={{ cx: 0.47, cy: 0.5, r: 0.17 }}
            luz={{
              cx: 0.48,
              cy: 0.52,
              curva: [
                [0, 0.08],
                [0.2, 0.22],
                [0.45, 0.45],
                [0.7, 0.3],
                [0.9, 0.05],
                [1, 0],
              ],
            }}
            pista="Toquen el sello para abrir"
            onFin={() => setEtapa("abierta")}
          >
            <div className="absolute top-[52%] left-1/2 w-[64%] -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="revelar text-[3.4cqw] tracking-[0.06em] text-cafe">{d.frase}</p>
              <p className="revelar mt-[6cqw] font-serif text-[15cqw] leading-none text-burdeos italic [animation-delay:.5s]">
                {d.nombre1}
              </p>
              <p className="revelar my-[2cqw] font-serif text-[8cqw] text-dorado italic [animation-delay:.9s]">&amp;</p>
              <p className="revelar font-serif text-[15cqw] leading-none text-burdeos italic [animation-delay:1.3s]">
                {d.nombre2}
              </p>
              <div className="revelar mx-auto mt-[7cqw] flex items-center justify-center gap-[3cqw] text-dorado [animation-delay:1.8s]" aria-hidden="true">
                <span className="h-px w-[12cqw] bg-dorado/70" />
                <span className="text-[2.6cqw]">◆</span>
                <span className="h-px w-[12cqw] bg-dorado/70" />
              </div>
              <p className="revelar mt-[4cqw] text-[3cqw] tracking-[0.16em] whitespace-nowrap text-cafe uppercase [animation-delay:2.1s]">
                {d.fechaTexto}
              </p>
            </div>
            <p className="pista absolute bottom-[2.5%] left-0 w-full text-center text-[2.8cqw] tracking-[0.3em] text-cafe uppercase [animation-delay:3s]">
              Deslicen hacia arriba
            </p>
          </AperturaCuadros>
        </div>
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
