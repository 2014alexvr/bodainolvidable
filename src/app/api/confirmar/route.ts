import { asegurarTablas, db } from "@/lib/db";

// Guarda la confirmación de asistencia de un invitado.
export async function POST(req: Request) {
  let datos: Record<string, unknown>;
  try {
    datos = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Datos no válidos" }, { status: 400 });
  }

  const invitacion = String(datos.invitacion ?? "").slice(0, 64);
  const nombre = String(datos.nombre ?? "").trim().slice(0, 120);
  const asiste = datos.asiste === true;
  const personas = Math.min(10, Math.max(asiste ? 1 : 0, Number(datos.personas) || 0));
  const mensaje = String(datos.mensaje ?? "").trim().slice(0, 600) || null;

  if (!invitacion || nombre.length < 2) {
    return Response.json({ ok: false, error: "Escriban su nombre" }, { status: 400 });
  }

  try {
    await asegurarTablas();
    await db().execute(
      "INSERT INTO confirmaciones (invitacion, nombre, asiste, personas, mensaje) VALUES (?, ?, ?, ?, ?)",
      [invitacion, nombre, asiste ? 1 : 0, personas, mensaje],
    );
    return Response.json({ ok: true });
  } catch (e) {
    console.error("confirmar:", (e as Error).message);
    return Response.json({ ok: false, error: "No pudimos guardar. Intenten de nuevo." }, { status: 500 });
  }
}
