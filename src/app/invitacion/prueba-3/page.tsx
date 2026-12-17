import type { Metadata } from "next";
import { Invitacion2 } from "@/components/invitacion/v2/Invitacion2";
import { prueba3 } from "@/components/invitacion/v2/datos";

export const metadata: Metadata = {
  title: "Ximena & Alex · Invitación",
  description: "Prueba 3 · Boda Inolvidable",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitacion2 d={prueba3} />;
}
