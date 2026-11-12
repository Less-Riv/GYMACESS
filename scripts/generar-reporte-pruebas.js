// Genera el reporte de pruebas del proyecto (T057) con el desglose por
// archivo: tipo, archivo, pass, fail, cancelled y skipped.
// Se ejecuta con: node scripts/generar-reporte-pruebas.js
import { spawn } from 'node:child_process';
import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CARPETA_PRUEBAS = path.join(RAIZ, 'backend', 'tests');

function ejecutar(archivo) {
  return new Promise((resolver) => {
    const proceso = spawn(
      process.execPath,
      [
        '--test',
        '--test-concurrency=1',
        '--test-timeout=30000',
        path.join(CARPETA_PRUEBAS, archivo),
      ],
      { cwd: path.join(RAIZ, 'backend') }
    );
    let salida = '';
    proceso.stdout.on('data', (trozo) => {
      salida += trozo.toString();
    });
    proceso.stderr.on('data', (trozo) => {
      salida += trozo.toString();
    });
    proceso.on('close', () => resolver(salida));
  });
}

function contar(salida, etiqueta) {
  const coincidencia = new RegExp(`^ℹ ${etiqueta} (\\d+)$`, 'm').exec(salida);
  return coincidencia ? Number(coincidencia[1]) : 0;
}

const filas = [];
for (const carpeta of ['contract', 'integration']) {
  const archivos = (await readdir(path.join(CARPETA_PRUEBAS, carpeta)))
    .filter((nombre) => nombre.endsWith('.test.js'))
    .sort();
  for (const archivo of archivos) {
    const salida = await ejecutar(path.join(carpeta, archivo));
    filas.push({
      tipo: carpeta,
      archivo,
      pass: contar(salida, 'pass'),
      fail: contar(salida, 'fail'),
      cancelled: contar(salida, 'cancelled'),
      skipped: contar(salida, 'skipped'),
    });
    process.stdout.write(`${filas[filas.length - 1].tipo}/${archivo}\n`);
  }
}

const cabecera = '"Tipo","Archivo","Pass","Fail","Cancelled","Skipped"';
const cuerpo = filas.map(
  (fila) =>
    `"${fila.tipo}","${fila.archivo}","${fila.pass}","${fila.fail}","${fila.cancelled}","${fila.skipped}"`
);
const csv = [cabecera, ...cuerpo].join('\n');

await writeFile(path.join(RAIZ, 'resultados-pruebas.csv'), `${csv}\n`, 'utf8');

const total = filas.reduce((suma, fila) => suma + fila.pass, 0);
const fallidos = filas.reduce((suma, fila) => suma + fila.fail, 0);
const omitidas = filas.reduce((suma, fila) => suma + fila.skipped, 0);
const canceladas = filas.reduce((suma, fila) => suma + fila.cancelled, 0);

const resumen = [
  '',
  '== Resumen de la suite completa del backend ==',
  `Fecha: ${new Date().toISOString().slice(0, 10)}`,
  `Archivos de prueba: ${filas.length}`,
  `Pruebas superadas: ${total}`,
  `Pruebas fallidas: ${fallidos}`,
  `Pruebas canceladas: ${canceladas}`,
  `Pruebas omitidas: ${omitidas}`,
  '',
].join('\n');

await writeFile(
  path.join(RAIZ, 'resultados-pruebas.txt'),
  resumen,
  'utf8'
);

process.stdout.write(`\nTotal: ${total} pass, ${fallidos} fail\n`);
