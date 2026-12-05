const express = require('express');

const app = express();
app.use(express.json());

app.post('/api/duraciones', (req, res) => {
  const duraciones = req.body?.segundos;

  if (!Array.isArray(duraciones) || duraciones.length === 0) {
    return res.status(400).json({
      error: 'La propiedad segundos debe ser un arreglo no vacío.',
    });
  }

  const errores = [];

  duraciones.forEach((valor, indice) => {
    if (typeof valor !== 'number') {
      errores.push({
        indice,
        valor,
        motivo: 'Debe ser un número.',
      });
    } else if (!Number.isSafeInteger(valor)) {
      errores.push({
        indice,
        valor,
        motivo: 'Debe ser un entero seguro.',
      });
    } else if (valor < 0) {
      errores.push({
        indice,
        valor,
        motivo: 'Debe ser mayor o igual a cero.',
      });
    }
  });

  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  const resultados = duraciones.map((segundosOriginales) => ({
    segundosOriginales,
    horas: Math.floor(segundosOriginales / 3600),
    minutos: Math.floor((segundosOriginales % 3600) / 60),
    segundos: segundosOriginales % 60,
  }));

  return res.status(200).json({ resultados });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'El cuerpo debe contener JSON válido.',
    });
  }

  return res.status(500).json({
    error: 'Ocurrió un error inesperado.',
  });
});

if (require.main === module) {
  const puerto = Number(process.env.PORT) || 3001;

  app.listen(puerto, '127.0.0.1', () => {
    console.log(`Ejercicio 1 disponible en http://127.0.0.1:${puerto}`);
  });
}

module.exports = app;