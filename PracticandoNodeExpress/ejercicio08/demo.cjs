const fs = require('node:fs');
const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const rutaBase = path.join(__dirname, 'constelaciones.sqlite');
const rutaDatos = path.join(
  __dirname,
  '..',
  'material_apoyo',
  'ejercicio08',
  'datos.json'
);

const db = new sqlite3.Database(rutaBase);

function ejecutar(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, parametros, function (error) {
      if (error) reject(error);
      else resolve({ cambios: this.changes });
    });
  });
}

function consultarUno(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, parametros, (error, fila) => {
      if (error) reject(error);
      else resolve(fila);
    });
  });
}

function consultarVarias(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, parametros, (error, filas) => {
      if (error) reject(error);
      else resolve(filas);
    });
  });
}

async function prepararBase() {
  await ejecutar('PRAGMA foreign_keys = ON');

  const configuracion = await consultarUno('PRAGMA foreign_keys');

  if (configuracion.foreign_keys !== 1) {
    throw new Error('No se pudieron activar las claves foráneas.');
  }

  await ejecutar(`
    CREATE TABLE IF NOT EXISTS constelaciones (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL UNIQUE CHECK (length(trim(nombre)) > 0)
    )
  `);

  await ejecutar(`
    CREATE TABLE IF NOT EXISTS estrellas (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL CHECK (length(trim(nombre)) > 0),
      brillo_registrado NUMERIC NOT NULL
        CHECK (
          typeof(brillo_registrado) IN ('integer', 'real')
          AND brillo_registrado >= 0
        ),
      constelacion_id INTEGER NOT NULL,
      FOREIGN KEY (constelacion_id) REFERENCES constelaciones(id)
    )
  `);

  const datos = JSON.parse(fs.readFileSync(rutaDatos, 'utf8'));

  await ejecutar('BEGIN TRANSACTION');

  try {
    for (const constelacion of datos.constelaciones) {
      await ejecutar(
        'INSERT OR IGNORE INTO constelaciones (id, nombre) VALUES (?, ?)',
        [constelacion.id, constelacion.nombre]
      );
    }

    for (const estrella of datos.estrellas) {
      await ejecutar(
        `INSERT OR IGNORE INTO estrellas
          (id, nombre, brillo_registrado, constelacion_id)
         VALUES (?, ?, ?, ?)`,
        [
          estrella.id,
          estrella.nombre,
          estrella.brillo_registrado,
          estrella.constelacion_id,
        ]
      );
    }

    await ejecutar('COMMIT');
  } catch (error) {
    await ejecutar('ROLLBACK');
    throw error;
  }
}

async function resumenConstelaciones() {
  return consultarVarias(`
    SELECT
      c.id,
      c.nombre,
      COUNT(e.id) AS cantidad_estrellas,
      AVG(e.brillo_registrado) AS promedio_brillo
    FROM constelaciones AS c
    LEFT JOIN estrellas AS e
      ON e.constelacion_id = c.id
    GROUP BY c.id, c.nombre
    ORDER BY c.id ASC
  `);
}

async function demostrarClaveForanea() {
  console.log('\nIntento de insertar una estrella para la constelación 999:');

  try {
    await ejecutar(
      `INSERT INTO estrellas
        (id, nombre, brillo_registrado, constelacion_id)
       VALUES (?, ?, ?, ?)`,
      [999, 'Estrella inválida', 1, 999]
    );

    console.log('ERROR: la inserción no debió permitirse.');
  } catch (error) {
    console.log(`Error de clave foránea capturado: ${error.message}`);
  }

  const fila = await consultarUno(
    'SELECT COUNT(*) AS cantidad FROM estrellas WHERE id = ?',
    [999]
  );

  console.log('Filas con id 999:', fila.cantidad);
}

function cerrarBase() {
  return new Promise((resolve, reject) => {
    db.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

async function main() {
  try {
    await prepararBase();

    console.log('Resumen de constelaciones:');
    console.table(await resumenConstelaciones());

    await demostrarClaveForanea();
  } catch (error) {
    console.error('Error en la demostración:', error.message);
    process.exitCode = 1;
  } finally {
    try {
      await cerrarBase();
    } catch (error) {
      console.error('No se pudo cerrar la base:', error.message);
      process.exitCode = 1;
    }
  }
}

if (require.main === module) {
  main();
}

module.exports = { resumenConstelaciones };