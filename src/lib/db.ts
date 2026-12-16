import mysql from "mysql2/promise";

// Conexión única a la base MySQL de Hostinger (variable DATABASE_URL).
let pool: mysql.Pool | null = null;

export function db() {
  const url = process.env.DATABASE_URL ?? process.env.URL_DE_LA_BASE_DE_DATOS;
  if (!url) throw new Error("Falta DATABASE_URL");
  pool ??= mysql.createPool({ uri: url, connectionLimit: 3, charset: "utf8mb4" });
  return pool;
}

let tablasListas = false;

export async function asegurarTablas() {
  if (tablasListas) return;
  await db().query(`
    CREATE TABLE IF NOT EXISTS confirmaciones (
      id INT AUTO_INCREMENT PRIMARY KEY,
      invitacion VARCHAR(64) NOT NULL,
      nombre VARCHAR(120) NOT NULL,
      asiste TINYINT(1) NOT NULL,
      personas TINYINT UNSIGNED NOT NULL DEFAULT 1,
      mensaje VARCHAR(600) NULL,
      creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX (invitacion)
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
  `);
  tablasListas = true;
}
