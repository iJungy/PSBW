const express = require('express');

const app = express();
app.use(express.json());

function validarCoordenadas(req, res, next) {
  const cuerpo = req.body;
  const errores = [];

  const campos = [
    { campo: 'latitud', minimo: -90, maximo: 90 },
    { campo: 'longitud', minimo: -180, maximo: 180 },
  ];

  for (const definicion of campos) {
    const { campo, minimo, maximo } = definicion;

    if (
      cuerpo === null ||
      typeof cuerpo !== 'object' ||
      Array.isArray(cuerpo) ||
      !Object.hasOwn(cuerpo, campo)
    ) {
      errores.push({
        campo,
        motivo: 'El campo es obligatorio.',
      });
      continue;
    }

    const valor = cuerpo[campo];

    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      errores.push({
        campo,
        motivo: 'Debe ser un número finito.',
      });
      continue;
    }

    if (valor < minimo || valor > maximo) {
      errores.push({
        campo,
        motivo: `Debe estar entre ${minimo} y ${maximo}.`,
      });
    }
  }

  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  req.coordenadasValidadas = {
    latitud: cuerpo.latitud,
    longitud: cuerpo.longitud,
  };

  return next();
}

app.post('/api/coordenadas', validarCoordenadas, (req, res) => {
  return res.status(200).json({
    valida: true,
    coordenadas: req.coordenadasValidadas,
  });
});

app.use((req, res) => {
  return res.status(404).json({ error: 'Ruta no encontrada.' });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      errores: [
        {
          campo: 'cuerpo',
          motivo: 'Debe contener JSON válido.',
        },
      ],
    });
  }

  return res.status(500).json({
    error: 'Ocurrió un error inesperado.',
  });
});

if (require.main === module) {
  const puerto = Number(process.env.PORT) || 3003;

  app.listen(puerto, '127.0.0.1', () => {
    console.log(`Ejercicio 3 disponible en http://127.0.0.1:${puerto}`);
  });
}

module.exports = app;