const express = require('express');
const operacionesRouter = require('./operaciones_router.cjs');

const app = express();

app.use('/api/operaciones', operacionesRouter);

app.use((req, res) => {
  return res.status(404).json({ error: 'Ruta no encontrada.' });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  const codigo = Number.isInteger(err.status) ? err.status : 500;
  const mensaje =
    codigo === 500 ? 'Ocurrió un error inesperado.' : err.message;

  return res.status(codigo).json({ error: mensaje });
});

if (require.main === module) {
  const puerto = Number(process.env.PORT) || 3004;

  app.listen(puerto, '127.0.0.1', () => {
    console.log(`Ejercicio 4 disponible en http://127.0.0.1:${puerto}`);
  });
}

module.exports = app;