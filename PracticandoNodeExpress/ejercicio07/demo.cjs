const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(
  path.join(__dirname, 'paquetes.sqlite')
);

const estadosPermitidos = [
  'recibido',
  'clasificado',
  'despachado',
];

const estadoAnteriorPorNuevo = {
  clasificado: 'recibido',
  despachado: 'clasificado',
};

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

async function cambiarEstado(id, nuevoEstado) {
  const errores = [];

  if (!Number.isInteger(id) || id <= 0) {
    errores.push('id debe ser un entero positivo.');
  }

  if (!estadosPermitidos.includes(nuevoEstado)) {
    errores.push(
      `nuevoEstado debe ser uno de estos valores: ${estadosPermitidos.join(', ')}.`
    );
  }

  if (errores.length > 0) {
    throw new TypeError(errores.join(' '));
  }

  const estadoAnterior = estadoAnteriorPorNuevo[nuevoEstado];

  // No existe una transición permitida hacia "recibido".
  if (estadoAnterior === undefined) {
    const paquete = await consultarUno(
      'SELECT id, estado FROM paquetes WHERE id = ?',
      [id]
    );

    if (!paquete) {
      return { resultado: 'no_encontrado', id };
    }

    return {
      resultado: 'transicion_invalida',
      id,
      estadoActual: paquete.estado,
      nuevoEstado,
    };
  }

  const actualizacion = await ejecutar(
    `UPDATE paquetes
     SET estado = ?
     WHERE id = ? AND estado = ?`,
    [nuevoEstado, id, estadoAnterior]
  );

  if (actualizacion.cambios > 0) {
    return {
      resultado: 'actualizado',
      id,
      estado: nuevoEstado,
    };
  }

  const paquete = await consultarUno(
    'SELECT id, estado FROM paquetes WHERE id = ?',
    [id]
  );

  if (!paquete) {
    return { resultado: 'no_encontrado', id };
  }

  return {
    resultado: 'transicion_invalida',
    id,
    estadoActual: paquete.estado,
    nuevoEstado,
  };
}

function consultarPaquete(id) {
  return consultarUno(
    'SELECT id, codigo, estado FROM paquetes WHERE id = ?',
    [id]
  );
}

function cerrarBase() {
  return new Promise((resolve, reject) => {
    db.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

async function demostrarIntento(id, nuevoEstado) {
  console.log(`\nIntento: id=${id}, nuevoEstado=${nuevoEstado}`);

  try {
    console.log(await cambiarEstado(id, nuevoEstado));
  } catch (error) {
    console.log(`Argumentos inválidos: ${error.message}`);
  }

  const paquete = await consultarPaquete(id);
  console.log('Estado final:', paquete ?? 'Paquete no encontrado.');
}

async function main() {
  try {
    await demostrarIntento(1, 'clasificado');
    await demostrarIntento(2, 'recibido');
    await demostrarIntento(999, 'clasificado');
    await demostrarIntento(1, 'desconocido');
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

module.exports = { cambiarEstado };