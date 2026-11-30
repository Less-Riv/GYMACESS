// Comprobación del contenido del PDF exportado (T056): descomprime los flujos
// del archivo y comprueba que aparecen el título, las cabeceras de la tabla,
// los totales y los datos del reporte, incluidos los acentos.
import zlib from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', '.env') });

const BASE = `http://localhost:${process.env.PORT || 3000}/api`;

const login = await fetch(`${BASE}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    correo: process.env.ADMIN_CORREO || 'admin@gimnasio.test',
    password: process.env.ADMIN_PASSWORD || 'Admin1234!',
  }),
});
const { token } = await login.json();

const respuesta = await fetch(
  `${BASE}/reportes/clientes/exportar?desde=2020-01-01&hasta=2030-12-31`,
  { headers: { Authorization: `Bearer ${token}` } }
);
const buffer = Buffer.from(await respuesta.arrayBuffer());

// El PDF guarda sus flujos comprimidos con Flate. El arranque del flujo es
// "stream" seguido de un salto de línea, y "endstream" marca el final (no debe
// confundirse con el arranque).
const texto = buffer.toString('latin1');
const flujos = [];
let cursor = 0;
while (cursor !== -1 && flujos.length < 40) {
  const inicio = texto.indexOf('stream', cursor);
  if (inicio === -1) break;
  let arranque = inicio + 'stream'.length;
  while (texto[arranque] === '\r' || texto[arranque] === '\n') arranque += 1;
  const finFlujo = texto.indexOf('endstream', arranque);
  if (finFlujo === -1) break;
  try {
    flujos.push(zlib.inflateSync(buffer.subarray(arranque, finFlujo)).toString('latin1'));
  } catch (_error) {
    // Flujo que no es Flate: se ignora.
  }
  cursor = finFlujo + 'endstream'.length;
}

// pdfkit dibuja el texto en hexadecimal y lo trocea según el kerning: cada
// trozo va entre ángulos y hay que concatenarlos en orden para reconstruir el
// texto dibujado.
const legible = [...flujos.join('\n').matchAll(/<([0-9a-fA-F]+)>/g)]
  .map((coincidencia) => Buffer.from(coincidencia[1], 'hex').toString('latin1'))
  .join('');

const muestras = [
  'Reporte de clientes',
  'Cliente',
  'Correo',
  'Registro',
  'Estado',
  'Periodo',
  'Total',
];

for (const muestra of muestras) {
  const presente = legible.includes(muestra);
  console.log(`${presente ? 'OK  ' : 'FALTA'} el PDF contiene "${muestra}"`);
}

// Los acentos del español travelan en los flujos del PDF.
const conAcento = /[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1]/i.test(legible);
console.log(`${conAcento ? 'OK  ' : 'FALTA'} el PDF conserva los acentos`);

// Los totales por estado se imprimen como pares legibles, no como objeto.
const totalesLegibles = legible.includes('activo:') && legible.includes('inactivo:');
console.log(`${totalesLegibles ? 'OK  ' : 'FALTA'} los totales por estado son legibles`);

// El archivo no debe llevar datos sensibles.
const sinSensibles =
  !legible.toLowerCase().includes('password') &&
  !legible.toLowerCase().includes('$2b$') &&
  !legible.toLowerCase().includes('descriptor');
console.log(`${sinSensibles ? 'OK  ' : 'FALTA'} el archivo no incluye datos sensibles`);

console.log(`\nPáginas del PDF: ${(texto.match(/\/Type\s*\/Page[^s]/g) || []).length}`);
console.log(`Tamaño: ${buffer.length} bytes`);
