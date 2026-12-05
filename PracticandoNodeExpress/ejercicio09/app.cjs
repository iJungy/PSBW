const express = require('express');
const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();
const { crearConsultas } = require('./registros_consultas.cjs');

function error400(mensaje) {
  const error = new Error(mensaje);
  error.status = 400;
  return error;
}

function leerNumero(query, nombre) {
  const texto = query[nombre];

  if (texto === undefined) return undefined;

  if (typeof texto !== 'string' || texto.trim() === '') {
    throw error400(`El parámetro ${nombre} es inválido.`);
  }

  const numero = Number(texto);

  if (!Number.isFinite(numero)) {
    throw error400(`El parámetro ${nombre} debe ser finito.`);
  }

  return numero;
}

function leerEntero(query, nombre, predeterminado, minimo, maximo) {
  const texto = query[nombre];

  if (texto === undefined) return predeterminado;

  if (typeof texto !== 'string' || texto.trim() === '') {
    throw error400(`El parámetro ${nombre} es inválido.`);
  }

  const numero = Number(texto);

  if (!Number.isInteger(numero) || numero < minimo || numero > maximo) {
    throw error400(`El parámetro ${nombre} debe ser un entero válido.`);
  }

  return numero;
}

function leerFiltros(query) {
  let estacion;

  if (query.estacion !== undefined) {
    if (typeof query.estacion !== 'string' || query.estacion.trim() === '') {
      throw error400('El parámetro estacion es inválido.');
    }

    estacion = query.estacion;
  }

  const minimo = leerNumero(query, 'minimo');
  const maximo = leerNumero(query, 'maximo');

  if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
    throw error400('minimo no puede ser mayor que maximo.');
  }

  return {
    estacion,
    minimo,
    maximo,
    pagina: leerEntero(query, 'pagina', 1, 1, Number.MAX_SAFE_INTEGER),
    limite: leerEntero(query, 'limite', 5, 1, 20),
  };
}

function crearApp(consultas) {
  const app = express();

  app.get('/api/registros', async (req, res) => {
    try {
      const filtros = leerFiltros(req.query);
      const resultado = await consultas.buscarRegistros(filtros);

      return res.status(200).json(resultado);
    } catch (error) {
      if (error.status === 400) {
        return res.status(400).json({ error: error.message });
      }

      console.error('Error al consultar registros:', error.message);

      return res.status(500).json({
        error: 'No fue posible consultar los registros.',
      });
    }
  });

  app.use((req, res) => {
    return res.status(404).json({ error: 'Ruta no encontrada.' });
  });

  return app;
}

if (require.main === module) {
  const db = new sqlite3.Database(
    path.join(__dirname, 'registros.sqlite')
  );
  const consultas = crearConsultas(db);
  const app = crearApp(consultas);
  const puerto = Number(process.env.PORT) || 3009;

  app.listen(puerto, '127.0.0.1', () => {
    console.log(`Ejercicio 9 disponible en http://127.0.0.1:${puerto}`);
  });
}

module.exports = { crearApp, leerFiltros };