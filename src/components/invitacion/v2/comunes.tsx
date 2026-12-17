"use client";

import { useEffect, useRef, useState } from "react";
import { Great_Vibes } from "next/font/google";

export const caligrafia = Great_Vibes({ subsets: ["latin"], weight: "400" });

/** Aparece suavemente cuando entra en pantalla. */
export function Aparece({ children, retraso = 0, className = "" }: { children: React.ReactNode; retraso?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)] ${
        visible ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-[6px]"
      } ${className}`}
      style={{ transitionDelay: `${retraso}ms` }}
    >
      {children}
    </div>
  );
}

export function Ornamento() {
  return (
    <svg viewBox="0 0 160 20" className="mx-auto h-5 w-40 text-dorado" aria-hidden="true">
      <path d="M0 10 H62" stroke="currentColor" strokeWidth=".8" />
      <path d="M98 10 H160" stroke="currentColor" strokeWidth=".8" />
      <path d="M80 2 C86 6 86 14 80 18 C74 14 74 6 80 2 Z" fill="none" stroke="currentColor" strokeWidth=".9" />
      <path d="M80 5 V15" stroke="currentColor" strokeWidth=".6" />
      <circle cx="68" cy="10" r="1.6" fill="currentColor" />
      <circle cx="92" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Titulo({ antetitulo, titulo }: { antetitulo: string; titulo: string }) {
  return (
    <Aparece className="text-center">
      <Ornamento />
      <p className="mt-5 text-[11px] font-medium tracking-[0.42em] text-cafe/80 uppercase">{antetitulo}</p>
      <h2 className="mx-auto mt-3 max-w-[320px] font-serif text-[25px] leading-snug font-medium tracking-[0.12em] text-burdeos uppercase">
        {titulo}
      </h2>
    </Aparece>
  );
}
