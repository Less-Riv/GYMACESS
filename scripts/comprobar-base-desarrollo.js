// Comprobación del estado de la base de desarrollo (T052).
import mysql from 'mysql2/promise';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', '.env') });

const conexion = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const [tipos] = await conexion.query(
  'SELECT id_tipo_membresia, nombre, precio FROM tipos_membresia'
);
console.log('tipos de membresia:', tipos.length ? JSON.stringify(tipos) : 'NINGUNO');

const [usuarios] = await conexion.query(
  "SELECT correo, rol, estado FROM usuarios WHERE rol IN ('administrador','recepcionista')"
);
console.log('usuarios de apoyo:', JSON.stringify(usuarios));

const [clientes] = await conexion.query(
  "SELECT correo, estado FROM clientes WHERE correo LIKE 'reporte-%'"
);
console.log('clientes de la semilla:', JSON.stringify(clientes));

await conexion.end();
