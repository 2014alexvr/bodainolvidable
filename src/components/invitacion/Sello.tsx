"use client";

// Sello de lacre dibujado por código, con las iniciales de la pareja.
// Al tocarlo se parte en dos mitades que caen (animación CSS en globals.css).

const BORDE =
  "M101.8 50.3 Q103.4 60.0 102.4 70.0 Q101.4 80.0 95.9 89.0 Q90.3 98.0 80.1 100.8 Q69.9 103.6 59.7 104.8 Q49.5 106.1 41.2 100.0 Q32.9 93.9 25.7 86.9 Q18.6 80.0 15.0 70.0 Q11.4 60.0 15.6 50.3 Q19.7 40.6 25.1 31.8 Q30.5 23.0 40.4 20.4 Q50.3 17.7 60.3 16.4 Q70.2 15.2 80.3 18.6 Q90.3 22.0 95.3 31.3 Q100.3 40.6 101.8 50.3 Z";

// línea de quiebre irregular, de arriba hacia abajo
const QUIEBRE = "L63 30 L55 44 L66 58 L54 72 L62 86 L57 120";
const MITAD_IZQ = `M0 0 L58 0 ${QUIEBRE} L0 120 Z`;
const MITAD_DER = `M120 0 L58 0 ${QUIEBRE} L120 120 Z`;

function Cara({ iniciales }: { iniciales: [string, string] }) {
  return (
    <>
      <path d={BORDE} fill="url(#lacre)" />
      <circle cx="59" cy="60" r="33" fill="url(#hundido)" />
      <circle cx="59" cy="60" r="33" fill="none" stroke="#4a0b16" strokeWidth="1.6" opacity=".7" />
      <circle cx="59" cy="60" r="29" fill="none" stroke="#c99a52" strokeWidth=".7" opacity=".55" />
      <g transform="translate(44 30) scale(.25)" fill="#d4ad5c">
        <rect x="58.4" y="6" width="3.2" height="16" rx="1" />
        <rect x="53.5" y="10.5" width="13" height="3.2" rx="1" />
        <circle cx="60" cy="27" r="5.5" />
        <path d="M18 70 L11 34 C24 46 32 51 40 51 L48 22 C52 38 55.5 44 60 44 C64.5 44 68 38 72 22 L80 51 C88 51 96 46 109 34 L102 70 Z" />
        <circle cx="11" cy="34" r="5" />
        <circle cx="48" cy="22" r="5" />
        <circle cx="72" cy="22" r="5" />
        <circle cx="109" cy="34" r="5" />
        <rect x="15" y="70" width="90" height="13" rx="3" />
      </g>
      <text
        x="59"
        y="77"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), Georgia, serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="22"
        fill="#d4ad5c"
      >
        {iniciales[0]} <tspan fontSize="15">&amp;</tspan> {iniciales[1]}
      </text>
      <path d="M30 40 Q40 26 58 22" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".18" />
    </>
  );
}

export function Sello({
  iniciales,
  roto,
  onTocar,
}: {
  iniciales: [string, string];
  roto: boolean;
  onTocar: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onTocar}
      disabled={roto}
      aria-label="Tocar el sello para abrir la invitación"
      className={`sello ${roto ? "sello-roto" : ""}`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="lacre" cx=".38" cy=".32" r=".8">
            <stop offset="0" stopColor="#a3223a" />
            <stop offset=".55" stopColor="#7a1426" />
            <stop offset="1" stopColor="#4a0b16" />
          </radialGradient>
          <radialGradient id="hundido" cx=".5" cy=".45" r=".6">
            <stop offset="0" stopColor="#6a1121" />
            <stop offset="1" stopColor="#7f1729" />
          </radialGradient>
          <clipPath id="izq">
            <path d={MITAD_IZQ} />
          </clipPath>
          <clipPath id="der">
            <path d={MITAD_DER} />
          </clipPath>
        </defs>
        <g className="mitad mitad-izq" clipPath="url(#izq)">
          <Cara iniciales={iniciales} />
        </g>
        <g className="mitad mitad-der" clipPath="url(#der)">
          <Cara iniciales={iniciales} />
        </g>
      </svg>
    </button>
  );
}
