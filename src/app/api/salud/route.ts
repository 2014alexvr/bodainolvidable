import mysql from "mysql2/promise";
import { connection } from "next/server";

// Diagnóstico: muestra solo los NOMBRES de las variables de base de datos
// (nunca sus valores) y si la conexión a MySQL funciona.
export async function GET() {
  await connection(); // se ejecuta en cada visita, no al compilar
  const nombres = Object.keys(process.env).filter((k) =>
    /DB|MYSQL|DATABASE|BASE_DE_DATOS/i.test(k),
  );

  const e = process.env;
  const url = e.DATABASE_URL ?? e.URL_DE_LA_BASE_DE_DATOS;
  const host = e.DB_HOST ?? e.MYSQL_HOST ?? e.DATABASE_HOST;
  const user = e.DB_USER ?? e.DB_USERNAME ?? e.MYSQL_USER ?? e.DATABASE_USER;
  const password =
    e.DB_PASSWORD ?? e.DB_PASS ?? e.MYSQL_PASSWORD ?? e.DATABASE_PASSWORD;
  const database =
    e.DB_NAME ?? e.DB_DATABASE ?? e.MYSQL_DATABASE ?? e.DATABASE_NAME;

  let conexion = "sin datos de conexión";
  if (url || (host && user)) {
    try {
      const c = url
        ? await mysql.createConnection(url)
        : await mysql.createConnection({ host, user, password, database });
      await c.query("SELECT 1");
      await c.end();
      conexion = "ok";
    } catch (err) {
      conexion = "error: " + (err as { code?: string }).code;
    }
  }

  return Response.json({ variables: nombres, conexion });
}
