"use client";

import { useState } from "react";

export function Confirmar({ invitacion, antesDe }: { invitacion: string; antesDe: string }) {
  const [asiste, setAsiste] = useState(true);
  const [estado, setEstado] = useState<"listo" | "enviando" | "ok" | "error">("listo");
  const [error, setError] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEstado("enviando");
    try {
      const r = await fetch("/api/confirmar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitacion,
          nombre: f.get("nombre"),
          asiste,
          personas: f.get("personas"),
          mensaje: f.get("mensaje"),
        }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      setEstado("ok");
    } catch (err) {
      setError((err as Error).message || "No pudimos guardar.");
      setEstado("error");
    }
  }

  if (estado === "ok") {
    return (
      <p className="fundido rounded-2xl border border-dorado/40 bg-perla p-6 text-center font-serif text-2xl text-burdeos">
        {asiste ? "¡Gracias! Los esperamos con mucha alegría." : "Gracias por avisarnos. Los vamos a extrañar."}
      </p>
    );
  }

  const campo =
    "w-full rounded border border-champan bg-perla px-4 py-3 text-tinta outline-none focus:border-burdeos";

  return (
    <form onSubmit={enviar} className="space-y-4 text-left">
      <p className="text-center text-sm">Por favor, confirmen antes del {antesDe}.</p>
      <input name="nombre" required minLength={2} placeholder="Nombre y apellido" className={campo} />
      <div className="grid grid-cols-2 gap-2">
        {[
          [true, "Asistiré"],
          [false, "No podré ir"],
        ].map(([v, t]) => (
          <button
            key={String(v)}
            type="button"
            onClick={() => setAsiste(v as boolean)}
            className={`rounded-full border px-4 py-3 text-sm tracking-wide transition ${
              asiste === v ? "border-burdeos bg-burdeos text-perla" : "border-champan bg-perla text-cafe"
            }`}
          >
            {t as string}
          </button>
        ))}
      </div>
      {asiste && (
        <label className="flex items-center justify-between gap-4 text-sm">
          ¿Cuántas personas asistirán (contándote)?
          <select name="personas" defaultValue="1" className="rounded border border-champan bg-perla px-3 py-2 text-tinta">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      )}
      <textarea name="mensaje" rows={3} maxLength={600} placeholder="Un mensaje para los novios (opcional)" className={campo} />
      {estado === "error" && <p className="text-sm text-burdeos">{error}</p>}
      <button
        disabled={estado === "enviando"}
        className="w-full rounded-full bg-burdeos px-6 py-4 text-sm font-medium tracking-[0.2em] text-perla uppercase transition hover:bg-[#5a0e1b] disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando…" : "Confirmar asistencia"}
      </button>
    </form>
  );
}
