"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AperturaCuadros } from "../AperturaCuadros";
import { CuentaRegresiva } from "../CuentaRegresiva";
import { RascaNumero } from "./RascaNumero";
import { PresentacionLuna, PresentacionMarco, PresentacionPortal } from "./Presentaciones";
import type { Datos2, Lugar2 } from "./datos";
import { Aparece, Ornamento, Titulo, caligrafia } from "./comunes";
import {
  MusicaFondo,
  PaseQR,
  SeccionCarta,
  SeccionConfirmar,
  SeccionDudas,
  SeccionFiesta,
  SeccionGaleria,
  SeccionGracias,
  SeccionHashtag,
  SeccionHoteles,
  SeccionItinerario,
  SeccionPersonas,
  SeccionPlaylist,
  SeccionRegalos,
  SeccionTrivia,
  SeccionVestimenta,
  SeccionVideo,
  useInvitado,
} from "./Secciones3";
import { SeccionFiltro } from "./FiltroCamara";

function agendar(nombre: string, l: Lugar2) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Boda Inolvidable//ES",
    "BEGIN:VEVENT",
    `UID:${l.inicioISO}-${l.tipo}@bodainolvidable.com`,
    `DTSTAMP:${l.inicioISO}`,
    `DTSTART:${l.inicioISO}`,
    `DTEND:${l.finISO}`,
    `SUMMARY:${l.tipo} · ${nombre}`,
    `LOCATION:${l.nombre}, ${l.direccion}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${l.tipo.toLowerCase()}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* ---------- portada animada (cisnes) ---------- */

/**
 * Tamaño (en cqw) de los nombres en la portada: el mismo para los dos, lo más grande posible
 * sin que el más largo se salga del arco (la caligrafía mide ~0,3 em por letra).
 */
function tamanoNombres(n1: string, n2: string) {
  return Math.min(17, 52 / (Math.max(n1.length, n2.length) * 0.3));
}

function Portada({ d, activa, video }: { d: Datos2; activa: boolean; video: React.RefObject<HTMLVideoElement | null> }) {
  const [respaldo, setRespaldo] = useState(false);

  useEffect(() => {
    if (!activa) return;
    const v = video.current;
    if (!v) return;
    // Es un elemento <video> del DOM: reiniciarlo aquí es lo correcto.
    // eslint-disable-next-line react-hooks/immutability
    v.currentTime = 0;
    v.play().catch(() => setRespaldo(true));
  }, [activa, video]);

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-[1600ms] ${activa ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <video
        ref={video}
        src={d.medios.portadaVideo}
        poster={d.medios.portadaInicio}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {respaldo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.medios.portadaFin} alt="" className="fundido absolute inset-0 h-full w-full object-cover" />
      )}

      {/* destello dorado de entrada */}
      {activa && <div className="destello pointer-events-none absolute inset-0" />}

      {activa && (
        <div className="absolute top-[19%] left-1/2 w-[66%] -translate-x-1/2 text-center">
          <p className="revelar text-[2.9cqw] font-medium tracking-[0.5em] text-cafe uppercase [animation-delay:1.2s] [text-shadow:0_0_12px_rgba(255,244,230,.9)]">
            Nuestra boda
          </p>
          <p
            className={`${caligrafia.className} revelar mt-[3cqw] leading-[1.05] [animation-delay:1.8s]`}
            style={{ fontSize: `${tamanoNombres(d.nombre1, d.nombre2)}cqw` }}
          >
            <span className="oro-brillante whitespace-nowrap">{d.nombre1}</span>
          </p>
          <p
            className={`${caligrafia.className} revelar text-[10cqw] leading-none text-dorado [animation-delay:2.4s] [text-shadow:0_0_14px_rgba(255,240,225,.95)]`}
          >
            &amp;
          </p>
          <p
            className={`${caligrafia.className} revelar leading-[1.05] [animation-delay:3s]`}
            style={{ fontSize: `${tamanoNombres(d.nombre1, d.nombre2)}cqw` }}
          >
            <span className="oro-brillante whitespace-nowrap">{d.nombre2}</span>
          </p>
        </div>
      )}

      {activa && (
        <div className="pista absolute bottom-[3%] left-0 w-full text-center [animation-delay:5s]">
          <p className="text-[2.6cqw] tracking-[0.35em] text-marfil uppercase [text-shadow:0_1px_6px_rgba(40,20,10,.8)]">
            Desliza hacia abajo
          </p>
          <svg viewBox="0 0 24 24" className="mx-auto mt-1 h-[6cqw] w-[6cqw] text-marfil drop-shadow" aria-hidden="true">
            <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>
      )}
    </div>
  );
}

/* ---------- secciones ---------- */

function SeccionFecha({ d }: { d: Datos2 }) {
  const [hechos, setHechos] = useState(0);
  const sumar = useCallback(() => setHechos((n) => n + 1), []);
  const pasos = ["Primero, el día…", "Ahora el mes…", "Y por último, el año…", ""];

  return (
    <section className="px-7 py-16">
      <Titulo antetitulo="La fecha" titulo="Raspa para revelar" />
      <Aparece retraso={200}>
        <div className="mx-auto mt-10 grid max-w-[330px] grid-cols-3 gap-4" style={{ containerType: "inline-size" }}>
          <RascaNumero valor={d.dia} onListo={sumar} />
          <RascaNumero valor={d.mes} onListo={sumar} />
          <RascaNumero valor={d.anio} onListo={sumar} />
        </div>
      </Aparece>
      <p className="mt-6 h-6 text-center font-serif text-lg text-cafe italic">{pasos[Math.min(hechos, 3)]}</p>

      <div
        className={`grid transition-all duration-1000 ${hechos >= 3 ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden text-center">
          <p className={`${caligrafia.className} mt-2 text-5xl text-burdeos`}>¡Guarda la fecha!</p>
          <p className="mt-3 text-xs tracking-[0.3em] text-cafe uppercase">{d.fechaLarga}</p>
          <div className="mx-auto mt-8 max-w-[340px]">
            <CuentaRegresiva fechaISO={d.fechaISO} />
          </div>
        </div>
      </div>
    </section>
  );
}

function AudioPase({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);
  const [avance, setAvance] = useState(0);
  const alternar = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };
  return (
    <div className="mt-5 flex items-center gap-3 rounded-full border border-dorado/50 bg-white/50 py-2 pr-4 pl-2 text-left">
      <audio
        ref={ref}
        src={src}
        preload="metadata"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onEnded={() => {
          setSonando(false);
          setAvance(0);
        }}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setAvance(a.currentTime / a.duration);
        }}
      />
      <button
        type="button"
        onClick={alternar}
        aria-label={sonando ? "Pausar mensaje de voz" : "Escuchar mensaje de voz"}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-burdeos text-marfil shadow-[0_4px_12px_rgba(110,30,40,.35)]"
      >
        {sonando ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
        )}
      </button>
      <div className="flex-1">
        <p className="text-[10px] tracking-[0.3em] text-dorado uppercase">{sonando ? "Escuchando…" : "Mensaje de voz"}</p>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-dorado/25">
          <div className="h-full rounded-full bg-burdeos transition-[width] duration-200" style={{ width: `${avance * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

function SeccionPase({ d, invitado }: { d: Datos2; invitado: string }) {

  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Pase del invitado" titulo="Con cariño, te esperamos" />
      <Aparece retraso={200}>
        <div className="relative mx-auto mt-10 max-w-[360px] rotate-[-1.2deg] rounded-[6px] bg-[linear-gradient(135deg,#fbf6ec,#f1e6d2)] p-2 shadow-[0_18px_40px_rgba(90,59,40,.25)]">
          <div className="relative flex rounded-[4px] border border-dorado/60">
            {/* talón */}
            <div className="flex w-12 items-center justify-center border-r border-dashed border-dorado/60">
              <span className="-rotate-90 font-serif text-sm tracking-[0.45em] whitespace-nowrap text-burdeos uppercase">
                Boda
              </span>
            </div>
            <div className="flex-1 px-5 py-6 text-center">
              <p className="text-[10px] font-medium tracking-[0.4em] text-dorado uppercase">Un mensaje para</p>
              <p className="mt-2 font-serif text-[28px] leading-tight text-burdeos">{invitado}</p>
              <p className={`${caligrafia.className} mt-1 text-2xl text-cafe`}>
                {d.nombre1} &amp; {d.nombre2}
              </p>
              <p className="mt-4 font-serif text-[15px] leading-relaxed text-cafe italic">“{d.mensajePase}”</p>
              {d.audioPase && <AudioPase src={d.audioPase} />}
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-dorado/40 pt-4 text-center">
                <div>
                  <p className="text-[9px] tracking-[0.3em] text-dorado uppercase">Fecha</p>
                  <p className="mt-1 font-serif text-[15px] text-cafe">
                    {d.dia}·{d.mes}·{d.anio}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.3em] text-dorado uppercase">Personas</p>
                  <p className="mt-1 font-serif text-[15px] text-cafe">{d.personas}</p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.3em] text-dorado uppercase">Mesa</p>
                  <p className="mt-1 font-serif text-[15px] text-cafe">{d.mesa ?? "Por asignar"}</p>
                </div>
              </div>
              {d.extra && <PaseQR d={d} invitado={invitado} />}
            </div>
          </div>
        </div>
      </Aparece>
    </section>
  );
}

function SeccionLugares({ d }: { d: Datos2 }) {
  return (
    <section className="px-6 py-16">
      <Titulo antetitulo="Ceremonia y fiesta" titulo="Dónde y cuándo" />
      <div className="mt-10 space-y-8">
        {d.lugares.map((l, i) => (
          <Aparece key={l.tipo} retraso={i * 150}>
            <article className="overflow-hidden rounded-[22px] bg-[#fbf7f0]/90 shadow-[0_16px_40px_rgba(90,59,40,.18)] ring-1 ring-dorado/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.foto} alt={l.nombre} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <div className="px-6 pt-6 pb-7 text-center">
                <p className={`${caligrafia.className} text-[40px] leading-none text-burdeos`}>{l.tipo}</p>
                <p className="mt-3 font-serif text-xl text-cafe">{l.nombre}</p>
                <p className="mt-1 text-[13px] text-cafe/75">{l.detalle}</p>
                <p className="mt-4 text-[13px] text-cafe">{l.fechaHora}</p>
                <p className="text-[13px] text-cafe/75">{l.direccion}</p>
                <div className="mt-6 flex justify-center gap-3">
                  <a
                    href={l.mapa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-burdeos px-6 py-2.5 text-[11px] tracking-[0.25em] text-marfil uppercase shadow-md"
                  >
                    Ver mapa
                  </a>
                  <button
                    type="button"
                    onClick={() => agendar(`${d.nombre1} & ${d.nombre2}`, l)}
                    className="rounded-full border border-burdeos/60 bg-white/60 px-6 py-2.5 text-[11px] tracking-[0.25em] text-burdeos uppercase"
                  >
                    Agendar
                  </button>
                </div>
              </div>
            </article>
          </Aparece>
        ))}
      </div>
    </section>
  );
}

/* ---------- invitación completa ---------- */

export function Invitacion2({ d }: { d: Datos2 }) {
  const [abierta, setAbierta] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const musica = useRef<HTMLAudioElement>(null);
  const invitado = useInvitado(d.invitadoPorDefecto);
  const x = d.extra;
  const sello = useMemo(
    () =>
      d.medios.pistaSello
        ? {
            pista: d.medios.pistaSello,
            iniciales: [d.nombre1[0], d.nombre2[0]] as [string, string],
            tipo: d.medios.tipoSello,
          }
        : undefined,
    [d.medios.pistaSello, d.medios.tipoSello, d.nombre1, d.nombre2],
  );

  useEffect(() => {
    document.documentElement.style.overflow = abierta ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [abierta]);

  // En el toque del sello se "desbloquea" el video (iPhone exige un gesto del usuario).
  const desbloquear = useCallback(() => {
    const v = video.current;
    // (las colecciones con presentación propia no tienen video de portada)
    v?.play()
      .then(() => {
        v.pause();
        v.currentTime = 0;
      })
      .catch(() => {});
    // La música empieza con el mismo toque del sello.
    const m = musica.current;
    if (m) {
      m.volume = 0.55;
      m.play().catch(() => {});
    }
  }, []);

  return (
    <div className="mx-auto max-w-[480px] bg-marfil shadow-[0_0_60px_rgba(0,0,0,.25)]">
      {x?.musica && <audio ref={musica} src={x.musica} loop preload="auto" />}
      {x?.musica && <MusicaFondo audio={musica} visible={abierta} />}
      <div className="escenario">
        <div className="escena" style={{ containerType: "inline-size" }}>
          <AperturaCuadros
            carpeta={d.medios.sobre}
            cuadros={d.medios.cuadrosSobre}
            fps={24}
            zona={d.medios.zonaSello ?? { cx: 0.47, cy: 0.5, r: 0.17 }}
            luz={{
              cx: 0.5,
              cy: 0.52,
              curva: [
                [0, 0.08],
                [0.25, 0.2],
                [0.55, 0.32],
                [0.72, 0.62],
                [0.86, 0.35],
                [1, 0.5],
              ],
            }}
            pista="Toquen el sello para abrir"
            onToque={desbloquear}
            onFin={() => setAbierta(true)}
            sello={sello}
          />
          {d.medios.presentacion?.tipo === "luna" ? (
            <PresentacionLuna d={d} activa={abierta} fondo={d.medios.presentacion.fondo} />
          ) : d.medios.presentacion?.tipo === "portal" ? (
            <PresentacionPortal
              d={d}
              activa={abierta}
              fondo={d.medios.presentacion.fondo}
              video={d.medios.presentacion.video}
              claro={d.medios.presentacion.claro}
            />
          ) : d.medios.presentacion?.tipo === "marco" ? (
            <PresentacionMarco d={d} activa={abierta} fondo={d.medios.presentacion.fondo} />
          ) : (
            <Portada d={d} activa={abierta} video={video} />
          )}
        </div>
      </div>

      <div
        className="bg-marfil bg-[length:100%_auto] bg-repeat-y"
        style={{ backgroundImage: `url(${d.medios.fondo})` }}
      >
        <SeccionFecha d={d} />
        <SeccionPase d={d} invitado={invitado} />
        {x?.carta && <SeccionCarta d={d} x={x} />}
        <SeccionLugares d={d} />
        {x && (
          <>
            {/* Cada sección aparece solo si la pareja la incluyó en sus datos. */}
            {!!x.itinerario?.length && <SeccionItinerario x={x} />}
            {!!x.hoteles?.length && <SeccionHoteles x={x} />}
            {x.vestimenta && <SeccionVestimenta x={x} />}
            {!!x.personas?.length && <SeccionPersonas x={x} />}
            {!!x.galeria?.length && <SeccionGaleria x={x} />}
            {!!x.trivia?.length && <SeccionTrivia x={x} />}
            {x.regalos && <SeccionRegalos x={x} />}
            {x.hashtag && <SeccionHashtag x={x} />}
            {x.video && <SeccionVideo x={x} />}
            {x.playlist && <SeccionPlaylist x={x} />}
            <SeccionConfirmar d={d} invitado={invitado} />
            <SeccionFiltro d={d} hashtag={x.hashtag ?? ""} />
            <SeccionFiesta x={x} />
            {!!x.contactos?.length && <SeccionDudas d={d} x={x} />}
            <SeccionGracias d={d} x={x} />
          </>
        )}

        <footer className="px-6 pt-10 pb-14 text-center">
          <Ornamento />
          <p className={`${caligrafia.className} mt-6 text-5xl text-burdeos`}>
            {d.nombre1} &amp; {d.nombre2}
          </p>
          {d.etiqueta && <p className="mt-3 text-[11px] tracking-[0.3em] text-cafe uppercase">{d.etiqueta}</p>}
          <a
            href="https://bodainolvidable.com"
            className="mt-8 inline-block text-[11px] tracking-wide text-cafe/70 underline-offset-4 hover:underline"
          >
            Invitación creada con Boda Inolvidable · bodainolvidable.com
          </a>
        </footer>
      </div>
    </div>
  );
}
