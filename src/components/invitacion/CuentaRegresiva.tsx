"use client";

import { useEffect, useState } from "react";

function partes(destino: number) {
  let d = Math.max(0, destino - Date.now());
  const dias = Math.floor(d / 864e5);
  d %= 864e5;
  const horas = Math.floor(d / 36e5);
  d %= 36e5;
  return { dias, horas, min: Math.floor(d / 6e4), seg: Math.floor((d % 6e4) / 1e3) };
}

export function CuentaRegresiva({ fechaISO }: { fechaISO: string }) {
  const destino = new Date(fechaISO).getTime();
  const [t, setT] = useState<ReturnType<typeof partes> | null>(null);

  useEffect(() => {
    const tic = () => setT(partes(destino));
    const primero = setTimeout(tic, 0);
    const id = setInterval(tic, 1000);
    return () => {
      clearTimeout(primero);
      clearInterval(id);
    };
  }, [destino]);

  const cajas: [string, number | undefined][] = [
    ["Días", t?.dias],
    ["Horas", t?.horas],
    ["Min", t?.min],
    ["Seg", t?.seg],
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {cajas.map(([nombre, valor]) => (
        <div key={nombre} className="rounded-2xl border border-dorado/40 bg-perla/80 py-3 text-center">
          <div className="font-serif text-3xl text-burdeos tabular-nums">
            {valor === undefined ? "–" : String(valor).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[11px] font-medium tracking-[0.2em] text-cafe uppercase">{nombre}</div>
        </div>
      ))}
    </div>
  );
}
