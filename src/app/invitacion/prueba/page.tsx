import type { Metadata } from "next";
import { Invitacion } from "@/components/invitacion/Invitacion";
import { invitacionPrueba } from "@/components/invitacion/datos";

export const metadata: Metadata = {
  title: "Ximena & Alex · Invitación",
  description: "Colección de prueba de Boda Inolvidable",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitacion d={invitacionPrueba} />;
}
