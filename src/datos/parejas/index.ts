import type { Pareja } from "@/lib/motor/tipos";
import { antonellaYJuanCristobal } from "./antonella-y-juan-cristobal";
import { maximilianoYMariaFernanda } from "./maximiliano-y-maria-fernanda";

// Registro de parejas. Para sumar una pareja: crear su archivo de datos y agregarlo aquí.
// (En la Etapa 7 esto pasa a la base de datos, con el formulario del portal de los novios.)
export const parejas: Record<string, Pareja> = Object.fromEntries(
  [maximilianoYMariaFernanda, antonellaYJuanCristobal].map((p) => [p.slug, p]),
);
