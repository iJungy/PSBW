const express = require('express');
const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

function leerId(texto) {
  const id = Number(texto);

  if (!Number.isSafeInteger(id) || id <= 0) {
    const error = new Error('El id debe ser un entero positivo.');
    error.status = 400;
    throw error;
  }

  return id;
}

function leerNombre(cuerpo) {
  if (
    cuerpo === null ||
    typeof cuerpo !== 'object' ||
    Array.isArray(cuerpo) ||
    typeof cuerpo.nombre !== 'string' ||
    cuerpo.nombre.trim() === ''
  ) {
    const error = new Error('nombre debe ser texto no vacío.');
    error.status = 400;
    throw error;
  }

  return cuerpo.nombre.trim();
}

function esNombreDuplicado(error) {
  return (
    error.code?.startsWith('SQLITE_CONSTRAINT') &&
    /UNIQUE constraint failed:\s*etiquetas\.nombre/i.test(error.message)
  );
}

function crearApp(db) {
  const app = express();

  app.use(express.json());

  app.get('/api/etiquetas', (req, res, next) => {
    const buscar = req.query.buscar ?? '';

    if (typeof buscar !== 'string') {
      return res.status(400).json({
        error: 'buscar debe ser un único valor de texto.',
      });
    }

    db.all(
      `SELECT id, nombre
       FROM etiquetas
       WHERE nombre LIKE ?
       ORDER BY id`,
      [`%${buscar}%`],
      (error, filas) => {
        if (error) return next(error);
        return res.status(200).json(filas);
      }
    );
  });

  app.post('/api/etiquetas', (req, res, next) => {
    let nombre;

    try {
      nombre = leerNombre(req.body);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }

    db.run(
      'INSERT INTO etiquetas (nombre) VALUES (?)',
      [nombre],
      function (error) {
        if (error) return next(error);

        return res.status(201).json({
          id: this.lastID,
          nombre,
        });
      }
    );
  });

  app.patch('/api/etiquetas/:id', (req, res, next) => {
    let id;
    let nombre;

    try {
      id = leerId(req.params.id);
      nombre = leerNombre(req.body);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }

    db.run(
      'UPDATE etiquetas SET nombre = ? WHERE id = ?',
      [nombre, id],
      function (error) {
        if (error) return next(error);

        if (this.changes === 0) {
          return res.status(404).json({
            error: 'Etiqueta no encontrada.',
          });
        }

        return res.status(200).json({ id, nombre });
      }
    );
  });

  app.delete('/api/etiquetas/:id', (req, res, next) => {
    let id;

    try {
      id = leerId(req.params.id);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }

    db.run(
      'DELETE FROM etiquetas WHERE id = ?',
      [id],
      function (error) {
        if (error) return next(error);

        if (this.changes === 0) {
          return res.status(404).json({
            error: 'Etiqueta no encontrada.',
          });
        }

        return res.status(204).end();
      }
    );
  });

  app.use((req, res) => {
    return res.status(404).json({ error: 'Ruta no encontrada.' });
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);

    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({
        error: 'El cuerpo debe contener JSON válido.',
      });
    }

    if (esNombreDuplicado(error)) {
      return res.status(409).json({
        error: 'Ya existe una etiqueta con ese nombre.',
      });
    }

    console.error('Error de SQLite:', error.message);

    return res.status(500).json({
      error: 'Ocurrió un error inesperado.',
    });
  });

  return app;
}

if (require.main === module) {
  const rutaBase = path.join(__dirname, 'etiquetas.sqlite');
  const db = new sqlite3.Database(rutaBase, (error) => {
    if (error) {
      console.error('No se pudo abrir la base de datos.');
      process.exitCode = 1;
      return;
    }

    const puerto = Number(process.env.PORT) || 3010;

    crearApp(db).listen(puerto, '127.0.0.1', () => {
      console.log(`Ejercicio 10 disponible en http://127.0.0.1:${puerto}`);
    });
  });
}

module.exports = { crearApp };