function crearConsultas(db) {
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

  async function buscarRegistros(filtros) {
    const condiciones = [];
    const parametros = [];

    if (filtros.estacion !== undefined) {
      condiciones.push('estacion COLLATE NOCASE = ?');
      parametros.push(filtros.estacion);
    }

    if (filtros.minimo !== undefined) {
      condiciones.push('temperatura >= ?');
      parametros.push(filtros.minimo);
    }

    if (filtros.maximo !== undefined) {
      condiciones.push('temperatura <= ?');
      parametros.push(filtros.maximo);
    }

    const where =
      condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';

    const conteo = await consultarUna(
      `SELECT COUNT(*) AS total FROM registros ${where}`,
      parametros
    );

    const datos = await consultarVarias(
      `SELECT id, estacion, temperatura, fecha
       FROM registros
       ${where}
       ORDER BY id ASC
       LIMIT ? OFFSET ?`,
      [...parametros, filtros.limite, (filtros.pagina - 1) * filtros.limite]
    );

    return {
      total: conteo.total,
      pagina: filtros.pagina,
      limite: filtros.limite,
      datos,
    };
  }

  return { buscarRegistros };
}

module.exports = { crearConsultas };