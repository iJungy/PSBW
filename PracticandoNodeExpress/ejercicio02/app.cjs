const express = require('express');

const app = express();
app.use(express.json());

app.post('/api/estadisticas', (req, res) => {
  const cuerpo = req.body;

  if (
    cuerpo === null ||
    typeof cuerpo !== 'object' ||
    Array.isArray(cuerpo)
  ) {
    return res.status(400).json({
      error: 'El cuerpo debe ser un objeto JSON.',
    });
  }

  const mediciones = cuerpo.mediciones;

  if (!Array.isArray(mediciones) || mediciones.length === 0) {
    return res.status(400).json({
      error: 'mediciones debe ser un arreglo no vacío.',
    });
  }

  const errores = [];

  mediciones.forEach((valor, indice) => {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      errores.push({
        campo: 'mediciones',
        indice,
        valor,
        motivo: 'Cada medición debe ser un número finito.',
      });
    }
  });

  const tieneMinimo = Object.hasOwn(cuerpo, 'minimo');
  const tieneMaximo = Object.hasOwn(cuerpo, 'maximo');

  const minimoValido =
    !tieneMinimo ||
    (typeof cuerpo.minimo === 'number' && Number.isFinite(cuerpo.minimo));

  const maximoValido =
    !tieneMaximo ||
    (typeof cuerpo.maximo === 'number' && Number.isFinite(cuerpo.maximo));

  if (!minimoValido) {
    errores.push({
      campo: 'minimo',
      valor: cuerpo.minimo,
      motivo: 'Debe ser un número finito.',
    });
  }

  if (!maximoValido) {
    errores.push({
      campo: 'maximo',
      valor: cuerpo.maximo,
      motivo: 'Debe ser un número finito.',
    });
  }

  if (
    tieneMinimo &&
    tieneMaximo &&
    minimoValido &&
    maximoValido &&
    cuerpo.minimo > cuerpo.maximo
  ) {
    errores.push({
      campos: ['minimo', 'maximo'],
      motivo: 'minimo no puede ser mayor que maximo.',
    });
  }

  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  const seleccionadas = mediciones.filter((valor) => {
    const cumpleMinimo = !tieneMinimo || valor >= cuerpo.minimo;
    const cumpleMaximo = !tieneMaximo || valor <= cuerpo.maximo;

    return cumpleMinimo && cumpleMaximo;
  });

  if (seleccionadas.length === 0) {
    return res.status(200).json({
      cantidad: 0,
      promedio: null,
      minimo: null,
      maximo: null,
    });
  }

  const escala = seleccionadas.reduce(
    (mayor, valor) => Math.max(mayor, Math.abs(valor)),
    0
  );

  const promedioNormalizado =
    escala === 0
      ? 0
      : seleccionadas.reduce((suma, valor) => suma + valor / escala, 0) /
        seleccionadas.length;

  const promedioSinRedondear = escala * promedioNormalizado;
  const promedio = Number(promedioSinRedondear.toFixed(2));

  const minimo = seleccionadas.reduce(
    (menor, valor) => Math.min(menor, valor),
    Infinity
  );

  const maximo = seleccionadas.reduce(
    (mayor, valor) => Math.max(mayor, valor),
    -Infinity
  );

  return res.status(200).json({
    cantidad: seleccionadas.length,
    promedio,
    minimo,
    maximo,
  });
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
  const puerto = Number(process.env.PORT) || 3002;

  app.listen(puerto, '127.0.0.1', () => {
    console.log(`Ejercicio 2 disponible en http://127.0.0.1:${puerto}`);
  });
}

module.exports = app;