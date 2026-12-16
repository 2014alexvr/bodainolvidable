function Corona({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="oro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6a24" />
          <stop offset="0.45" stopColor="#f3e1a6" />
          <stop offset="1" stopColor="#a8822f" />
        </linearGradient>
      </defs>
      <g fill="url(#oro)">
        <path d="M14 62 L8 22 L32 42 L44 14 L60 38 L76 14 L88 42 L112 22 L106 62 Z" />
        <rect x="12" y="64" width="96" height="9" rx="2" />
        <circle cx="8" cy="20" r="4.5" />
        <circle cx="44" cy="12" r="4.5" />
        <circle cx="60" cy="8" r="5" />
        <circle cx="76" cy="12" r="4.5" />
        <circle cx="112" cy="20" r="4.5" />
      </g>
      <g fill="#7a1426">
        <circle cx="60" cy="52" r="4" />
        <circle cx="36" cy="54" r="3" />
        <circle cx="84" cy="54" r="3" />
      </g>
    </svg>
  );
}

const paleta = [
  { nombre: "Marfil", color: "#f6efe4" },
  { nombre: "Champán", color: "#e3cfb0" },
  { nombre: "Dorado", color: "#b8913f" },
  { nombre: "Burdeos", color: "#7a1426" },
  { nombre: "Café", color: "#5a3b28" },
];

export default function Home() {
  return (
    <main className="papel flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <Corona className="aparecer w-24 sm:w-28" />

      <h1 className="aparecer-2 mt-6 font-serif text-5xl leading-[1.05] font-medium text-burdeos sm:text-7xl">
        Boda
        <br />
        Inolvidable
      </h1>

      <div className="aparecer-2 mt-6 flex items-center gap-3 text-dorado">
        <span className="h-px w-16 bg-dorado/60" />
        <span aria-hidden="true">✦</span>
        <span className="h-px w-16 bg-dorado/60" />
      </div>

      <p className="aparecer-3 mt-6 max-w-md font-serif text-2xl italic text-cafe sm:text-3xl">
        Invitaciones digitales cinematográficas
      </p>
      <p className="aparecer-3 mt-3 max-w-md text-sm tracking-wide text-cafe/80">
        Sello de lacre, lazo de seda y una foto que tus invitados descubren con el dedo.
      </p>

      <p className="aparecer-3 mt-10 text-xs font-medium tracking-[0.4em] text-burdeos uppercase">
        Muy pronto
      </p>
      <p className="aparecer-3 mt-1 text-xs tracking-[0.3em] text-cafe/60 uppercase">Coming soon</p>

      <div className="aparecer-3 mt-12 flex gap-3" aria-label="Paleta de la marca">
        {paleta.map((p) => (
          <span
            key={p.nombre}
            title={p.nombre}
            className="h-6 w-6 rounded-full border border-cafe/15 shadow-sm"
            style={{ background: p.color }}
          />
        ))}
      </div>

      <footer className="mt-16 text-xs text-cafe/50">© 2026 bodainolvidable.com</footer>
    </main>
  );
}
