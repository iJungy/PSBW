const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(
  path.join(__dirname, 'observaciones.sqlite')
);

function consultarUna(sql, parametros = []) {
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

function validarFiltros(filtros) {
  if (
    filtros === null ||
    typeof filtros !== 'object' ||
    Array.isArray(filtros)
  ) {
    throw new TypeError('Los filtros deben ser un objeto.');
  }

  const pagina = filtros.pagina === undefined ? 1 : filtros.pagina;
  const limite = filtros.limite === undefined ? 5 : filtros.limite;

  if (!Number.isInteger(pagina) || pagina < 1) {
    throw new TypeError('pagina debe ser un entero mayor o igual a 1.');
  }

  if (!Number.isInteger(limite) || limite < 1 || limite > 20) {
    throw new TypeError('limite debe ser un entero entre 1 y 20.');
  }

  if (
    filtros.categoria !== undefined &&
    typeof filtros.categoria !== 'string'
  ) {
    throw new TypeError('categoria debe ser texto.');
  }

  if (filtros.texto !== undefined && typeof filtros.texto !== 'string') {
    throw new TypeError('texto debe ser texto.');
  }

  return { pagina, limite };
}

async function buscarObservaciones(filtros = {}) {
  const { pagina, limite } = validarFiltros(filtros);
  const condiciones = [];
  const parametros = [];

  if (filtros.categoria !== undefined) {
    condiciones.push('categoria = ?');
    parametros.push(filtros.categoria);
  }

  if (filtros.texto !== undefined) {
    condiciones.push('descripcion LIKE ?');
    parametros.push(`%${filtros.texto}%`);
  }

  const where =
    condiciones.length > 0
      ? `WHERE ${condiciones.join(' AND ')}`
      : '';

  const conteo = await consultarUna(
    `SELECT COUNT(*) AS total
     FROM observaciones
     ${where}`,
    parametros
  );

  const datos = await consultarVarias(
    `SELECT id, categoria, descripcion, fecha
     FROM observaciones
     ${where}
     ORDER BY id ASC
     LIMIT ? OFFSET ?`,
    [...parametros, limite, (pagina - 1) * limite]
  );

  return {
    total: conteo.total,
    pagina,
    limite,
    datos,
  };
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
    console.log('Caso con filtros y paginación:');
    console.log(
      await buscarObservaciones({
        categoria: 'flora',
        texto: 'hojas',
        pagina: 2,
        limite: 2,
      })
    );

    console.log('\nCaso sin coincidencias:');
    console.log(
      await buscarObservaciones({
        categoria: 'no existe',
        pagina: 1,
        limite: 5,
      })
    );

    console.log('\nCaso con paginación inválida:');

    try {
      await buscarObservaciones({
        pagina: 0,
        limite: 2,
      });
    } catch (error) {
      console.log(`Consulta rechazada: ${error.message}`);
    }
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

module.exports = { buscarObservaciones };