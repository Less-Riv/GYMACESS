// Carga la semilla del Sprint 4 en la base de desarrollo y comprueba que
// quedan datos representativos para los reportes (T052, T056).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', '.env') });

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const conexion = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  multipleStatements: true,
});

// Las semillas anteriores se aplican primero: la del Sprint 4 usa los tipos de
// membresía de ejemplo del Sprint 2. Todas son idempotentes.
const semillas = [
  'database/seeds/seed-datos-sprint2.sql',
  'database/seeds/seed-datos-sprint3.sql',
  'database/seeds/seed-datos-sprint4.sql',
];

for (const semilla of semillas) {
  const sql = await readFile(path.join(RAIZ, ...semilla.split('/')), 'utf8');
  await conexion.query(sql);
  console.log(`semilla aplicada: ${semilla}`);
}

const consultas = {
  clientes: "SELECT COUNT(*) AS n FROM clientes WHERE correo LIKE 'reporte-%'",
  membresias:
    "SELECT COUNT(*) AS n FROM membresias m INNER JOIN clientes c ON c.id_cliente = m.id_cliente WHERE c.correo LIKE 'reporte-%'",
  pagos:
    "SELECT COUNT(*) AS n FROM pagos p INNER JOIN clientes c ON c.id_cliente = p.id_cliente WHERE c.correo LIKE 'reporte-%'",
  accesos:
    "SELECT COUNT(*) AS n FROM accesos a INNER JOIN clientes c ON c.id_cliente = a.id_cliente WHERE c.correo LIKE 'reporte-%'",
};

for (const [nombre, consulta] of Object.entries(consultas)) {
  const [filas] = await conexion.query(consulta);
  console.log(`${nombre}: ${filas[0].n}`);
}

await conexion.end();
