const express = require('express');

const router = express.Router();

function leerNumero(query, nombre) {
  const valor = query[nombre];

  if (typeof valor !== 'string' || valor.trim() === '') {
    const error = new Error(`El parámetro ${nombre} falta o es inválido.`);
    error.status = 400;
    throw error;
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    const error = new Error(`El parámetro ${nombre} debe ser finito.`);
    error.status = 400;
    throw error;
  }

  return numero;
}

router.get('/division', (req, res, next) => {
  try {
    const a = leerNumero(req.query, 'a');
    const b = leerNumero(req.query, 'b');

    if (b === 0) {
      const error = new Error('No se puede dividir entre cero.');
      error.status = 422;
      throw error;
    }

    return res.status(200).json({ resultado: a / b });
  } catch (error) {
    return next(error);
  }
});

router.get('/raiz', (req, res, next) => {
  try {
    const valor = leerNumero(req.query, 'valor');

    if (valor < 0) {
      const error = new Error('No se puede calcular la raíz de un número negativo.');
      error.status = 422;
      throw error;
    }

    return res.status(200).json({ resultado: Math.sqrt(valor) });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;