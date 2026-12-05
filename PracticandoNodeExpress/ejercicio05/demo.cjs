const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const rutaBase = path.join(__dirname, 'muestras.sqlite');

let db;
let conexionLista;

function conectar() {
  if (!conexionLista) {
    conexionLista = new Promise((resolve, reject) => {
      db = new sqlite3.Database(rutaBase, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve(db);
        }
      });
    });
  }

  return conexionLista;
}

async function ejecutar(sql, parametros = []) {
  const conexion = await conectar();

  return new Promise((resolve, reject) => {
    conexion.run(sql, parametros, function (error) {
      if (error) {
        reject(error);
      } else {
        resolve({
          id: this.lastID,
          cambios: this.changes,
        });
      }
    });
  });
}

async function consultarTodas() {
  const conexion = await conectar();

  return new Promise((resolve, reject) => {
    conexion.all(
      'SELECT id, codigo, masa_gramos FROM muestras ORDER BY id',
      [],
      (error, filas) => {
        if (error) {
          reject(error);
        } else {
          resolve(filas);
        }
      }
    );
  });
}

function validarLote(muestras) {
  if (!Array.isArray(muestras) || muestras.length === 0) {
    throw new TypeError('El lote debe ser un arreglo no vacío.');
  }

  const errores = [];
  const loteNormalizado = [];

  muestras.forEach((muestra, indice) => {
    if (muestra === null || typeof muestra !== 'object') {
      errores.push(`La muestra ${indice} debe ser un objeto.`);
      return;
    }

    const codigo =
      typeof muestra.codigo === 'string' ? muestra.codigo.trim() : '';

    if (codigo.length === 0) {
      errores.push(`La muestra ${indice} debe tener un código de texto no vacío.`);
    }

    if (
      typeof muestra.masa_gramos !== 'number' ||
      !Number.isFinite(muestra.masa_gramos) ||
      muestra.masa_gramos <= 0
    ) {
      errores.push(
        `La masa de la muestra ${indice} debe ser un número finito positivo.`
      );
    }

    loteNormalizado.push({
      codigo,
      masa_gramos: muestra.masa_gramos,
    });
  });

  if (errores.length > 0) {
    throw new TypeError(errores.join(' '));
  }

  return loteNormalizado;
}

async function insertarLote(muestras) {
  // Se valida todo antes de iniciar la transacción.
  const loteValidado = validarLote(muestras);

  await ejecutar('BEGIN TRANSACTION');

  try {
    for (const muestra of loteValidado) {
      await ejecutar(
        'INSERT INTO muestras (codigo, masa_gramos) VALUES (?, ?)',
        [muestra.codigo, muestra.masa_gramos]
      );
    }

    await ejecutar('COMMIT');
  } catch (error) {
    try {
      await ejecutar('ROLLBACK');
    } catch (errorRollback) {
      error.rollbackError = errorRollback.message;
    }

    throw error;
  }
}

async function mostrarMuestras(titulo) {
  const filas = await consultarTodas();

  console.log(`\n${titulo}`);
  console.table(filas);
}

async function demostrarLote(titulo, muestras) {
  await mostrarMuestras(`Antes: ${titulo}`);

  try {
    await insertarLote(muestras);
    console.log(`${titulo}: lote insertado correctamente.`);
  } catch (error) {
    console.log(`${titulo}: lote rechazado.`);
    console.log(`Motivo: ${error.message}`);
  }

  await mostrarMuestras(`Después: ${titulo}`);
}

async function cerrarConexion() {
  if (!conexionLista) return;

  try {
    const conexion = await conexionLista;

    await new Promise((resolve, reject) => {
      conexion.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  } catch {
    // La conexión no llegó a abrirse.
  }
}

async function main() {
  try {
    await demostrarLote('lote válido', [
      { codigo: 'M011', masa_gramos: 1.1 },
      { codigo: 'M012', masa_gramos: 2.2 },
    ]);

    await demostrarLote('lote con código repetido', [
      { codigo: 'M010', masa_gramos: 1.2 },
      { codigo: 'M001', masa_gramos: 5 },
    ]);

    await demostrarLote('lote con masa inválida', [
      { codigo: 'M013', masa_gramos: -2 },
    ]);
  } catch (error) {
    console.error('Error al ejecutar la demostración:', error.message);
    process.exitCode = 1;
  } finally {
    await cerrarConexion();
  }
}

if (require.main === module) {
  main();
}

module.exports = { insertarLote };