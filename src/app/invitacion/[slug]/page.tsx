import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Invitacion2 } from "@/components/invitacion/v2/Invitacion2";
import { colecciones } from "@/datos/colecciones";
import { parejas } from "@/datos/parejas";
import { armarInvitacion } from "@/lib/motor/armar";

// Ruta única del motor: /invitacion/<pareja>?i=<código del invitado>
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ i?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = parejas[(await params).slug];
  if (!p) return {};
  return {
    title: `${p.nombre1} & ${p.nombre2} · Invitación`,
    description: "Invitación de boda · Boda Inolvidable",
    robots: { index: false, follow: false },
  };
}

async function Contenido({ params, searchParams }: Props) {
  const p = parejas[(await params).slug];
  const c = p && colecciones[p.coleccion];
  if (!p || !c) notFound();
  const i = (await searchParams).i;
  // El invitado se busca aquí, en el servidor: al navegador solo llega el suyo.
  return <Invitacion2 d={armarInvitacion(p, c, Array.isArray(i) ? i[0] : i)} />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-marfil" />}>
      <Contenido {...props} />
    </Suspense>
  );
}
