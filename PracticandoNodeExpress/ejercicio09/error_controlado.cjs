const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();
const { crearConsultas } = require('./registros_consultas.cjs');
const { crearApp } = require('./app.cjs');

const db = new sqlite3.Database(
  path.join(__dirname, 'registros.sqlite')
);

db.close((error) => {
  if (error) {
    console.error('No se pudo cerrar la conexión:', error.message);
    process.exitCode = 1;
    return;
  }

  const app = crearApp(crearConsultas(db));

  app.listen(3019, '127.0.0.1', () => {
    console.log('Prueba de error en http://127.0.0.1:3019');
  });
});