# Practicando Node Express y SQLite3

Proyecto de diez ejercicios de programación web con Express 5 y SQLite3. Cada ejercicio se ejecuta y verifica de manera independiente.

## Requisitos e instalación

- Node.js y npm.
- Thunder Client para las pruebas HTTP.
- Dependencias declaradas en `package.json`.

Desde esta carpeta instala las dependencias:

```bash
npm install
```
Las rutas HTTP se pueden probar desde Thunder Client. Los ejercicios que usan SQLite se demuestran con los scripts indicados abajo.

## Ejercicio 1: Conversión de duraciones por lote

- **Archivo:** `ejercicio01/app.cjs`
- **Ejecución:** `node ejercicio01/app.cjs`
- **Puerto:** 3001
- **Ruta:** `POST /api/duraciones`
- **Recibe y devuelve:** un arreglo `segundos`; devuelve las duraciones convertidas a horas, minutos y segundos.
- **Validaciones:** arreglo no vacío; cada valor debe ser un entero seguro no negativo. Si hay errores, rechaza el lote e informa los índices.
- **Pruebas:** lote válido `[0,65,3661]`, arreglo vacío y lote inválido `[60,-1,"90",2.5]`.
- **Evidencias:** `evidencias/ejercicio01/`, con solicitudes y respuestas de Thunder Client.
- **Dificultad y solución:** No sabía como comenzar, como conectar el proyecto, en lugar de postman, utilicé lo que es Thunder Client que viene en una extensión en Visual Studio Code.

## Ejercicio 2: Estadísticas con filtros

- **Archivo:** `ejercicio02/app.cjs`
- **Ejecución:** `node ejercicio02/app.cjs`
- **Puerto:** 3002
- **Ruta:** `POST /api/estadisticas`
- **Recibe y devuelve:** mediciones y límites opcionales; devuelve cantidad, promedio, mínimo y máximo de los datos filtrados.
- **Validaciones:** arreglo no vacío de números finitos; límites numéricos inclusivos; rechaza límites invertidos. Si no hay coincidencias, las estadísticas son `null`.
- **Pruebas:** ejemplo del documento, intervalo sin coincidencias, límites invertidos y arreglo con dato inválido.
- **Evidencias:** `evidencias/ejercicio02/`, con solicitudes y respuestas de Thunder Client.
- **Dificultad y solución:** Busqué con ayuda de la IA como podría hacerlo y comenzó a darme recomendaciones, de ahí fuí haciendo el código y repasando cosas con la IA de funciones y utilidades del lenguaje.

## Ejercicio 3: Validaciones mediante middleware

- **Archivo:** `ejercicio03/app.cjs`
- **Ejecución:** `node ejercicio03/app.cjs`
- **Puerto:** 3003
- **Ruta:** `POST /api/coordenadas`
- **Recibe y devuelve:** latitud y longitud; devuelve `valida: true` y las coordenadas cuando son válidas.
- **Validaciones:** ambos campos son obligatorios, numéricos y finitos; latitud entre -90 y 90, longitud entre -180 y 180. El middleware acumula los errores.
- **Pruebas:** coordenadas válidas, extremos permitidos y errores en ambos campos.
- **Evidencias:** `evidencias/ejercicio03/`, con solicitudes y respuestas de Thunder Client.
- **Dificultad y solución:** Aquí el detalle fue las coordenandas validas, busqué como podria hacerlo, pero venian cosas que no entendia, y le pasaba los codigos a la IA y me fue explicando.

## Ejercicio 4: Router y manejo centralizado de errores

- **Archivos:** `ejercicio04/app.cjs`, `ejercicio04/operaciones.router.cjs`
- **Ejecución:** `node ejercicio04/app.cjs`
- **Puerto:** 3004
- **Rutas:** `GET /api/operaciones/division?a=...&b=...` y `GET /api/operaciones/raiz?valor=...`.
- **Validaciones y respuestas:** parámetros ausentes, repetidos, vacíos, no numéricos o no finitos: `400`; división entre cero y raíz negativa: `422`; ruta inexistente: `404`; error inesperado: `500`.
- **Pruebas:** división 12/3, raíz de 81, parámetro ausente, división entre cero, raíz negativa y ruta inexistente. Agrega pruebas de parámetro repetido, vacío y no finito.
- **Evidencias:** `evidencias/ejercicio04/`, con solicitudes y respuestas de Thunder Client.
- **Dificultad y solución:** Aquí la dificultad que hubo fue la de como manejar diferentes operaciones, no sabía como dividirla o como partirla, entonces primeros pasos, fue investigar y después preguntar con la IA.

## Ejercicio 5: Inserción múltiple con transacción

- **Archivo:** `ejercicio05/demo.cjs`
- **Base de datos:** `ejercicio05/muestras.sqlite`
- **Preparación y ejecución**, desde la raíz:

  ```bash
  node material_apoyo/preparar.cjs 05 ejercicio05/muestras.sqlite
  node ejercicio05/demo.cjs
  ```

- **Función y validaciones:** `insertarLote(muestras)` comprueba el arreglo, códigos no vacíos y masas positivas finitas. Los `INSERT` son parametrizados y se confirman solo cuando termina el lote.
- **Pruebas:** lote válido, lote que falla por código `M001` duplicado y masa inválida. Comprueba que `M010` no quede guardada después del rollback.
- **Evidencias:** `evidencias/ejercicio05/`, con la salida del script antes y después de cada lote.


## Ejercicio 6: Consultas con filtros y paginación

- **Archivo:** `ejercicio06/demo.cjs`
- **Base de datos:** `ejercicio06/observaciones.sqlite`
- **Preparación y ejecución**, desde la raíz:

  ```bash
  node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite
  node ejercicio06/demo.cjs
  ```

- **Función y validaciones:** `buscarObservaciones({categoria,texto,pagina,limite})` combina filtros parametrizados, cuenta todas las coincidencias y ordena por `id`. Página predeterminada: 1; límite predeterminado: 5 y rango permitido: 1–20.
- **Pruebas:** `categoria=flora`, `texto=hojas`, `pagina=2`, `limite=2` debe producir total 5 e IDs 6 y 10. También prueba página sin filas y paginación inválida.
- **Evidencias:** `evidencias/ejercicio06/`, con la salida del script.


## Ejercicio 7: Actualizaciones condicionadas

- **Archivo:** `ejercicio07/demo.cjs`
- **Base de datos:** `ejercicio07/paquetes.sqlite`
- **Preparación y ejecución**, desde la raíz:

  ```bash
  node material_apoyo/preparar.cjs 07 ejercicio07/paquetes.sqlite
  node ejercicio07/demo.cjs
  ```

- **Función y validaciones:** `cambiarEstado(id,nuevoEstado)` valida el ID y estado. El `UPDATE` exige que el estado anterior coincida. Devuelve `actualizado`, `no_encontrado` o `transicion_invalida`.
- **Pruebas:** ID 1 de recibido a clasificado; ID 2 de clasificado a recibido; ID 999. Consulta el paquete tras cada intento.
- **Evidencias:** `evidencias/ejercicio07/`, con la salida del script.
- **Dificultad y solución:** Lo que más me costó de esto fue practicamente fueron las rutas correctas, al parecer hubo problemas cuando descomprimí el archivo, entonces cuando quería correrlo no me dejaba, y estuvo asi por un tiempo, ya después no sé exactamente que pasó, pero me jaló sin problemas y pude trabajar normal.

## Ejercicio 8: Relaciones y consultas agregadas

- **Archivo:** `ejercicio08/demo.cjs`
- **Base de datos:** `ejercicio08/constelaciones.sqlite`
- **Ejecución**, desde la raíz: `node ejercicio08/demo.cjs`.
- **Implementación:** crea las tablas, activa y verifica las claves foráneas, e inserta los datos de `material_apoyo/ejercicio08/datos.json` sin duplicarlos. `resumenConstelaciones()` usa `LEFT JOIN` y agregación para incluir constelaciones vacías.
- **Pruebas:** resumen completo, ejecutar nuevamente para verificar que no duplica datos e intentar insertar una estrella con constelación 999. Verifica que esa fila no se guarde.
- **Evidencias:** `evidencias/ejercicio08/`, con la salida del script.
- **Dificultad y solución:** En este ejercicio no sabia como diferenciar o como probar las constelaciones, le pedí ayuda a la IA y me dijo como podia colocarlo para que se viera todo.

## Ejercicio 9: API con filtros combinados y SQLite3

- **Archivos:** `ejercicio09/app.cjs`, `ejercicio09/registros.consultas.cjs`
- **Base de datos:** `ejercicio09/registros.sqlite`
- **Preparación y ejecución**, desde la raíz:

  ```bash
  node material_apoyo/preparar.cjs 09 ejercicio09/registros.sqlite
  node ejercicio09/app.cjs
  ```

- **Puerto y ruta:** puerto 3009; `GET /api/registros`.
- **Validaciones:** filtros opcionales de estación y temperatura, límites inclusivos y paginación. Los filtros se combinan y se parametrizan; SQL está separado del manejador. Errores de SQLite devuelven `500` con mensaje genérico.
- **Pruebas:** ejemplo del documento debe producir total 3 e IDs 1 y 4; comprueba segunda página, sin coincidencias, límites invertidos y paginación inválida.
- **Error controlado:** ejecuta `node ejercicio09/error-controlado.cjs` y solicita `GET http://127.0.0.1:3019/api/registros`. Debe responder `500` sin revelar detalles de SQLite.
- **Evidencias:** `evidencias/ejercicio09/`, con solicitudes, respuestas y prueba de error controlado.
- **Dificultad y solución:** En este ejercicio fue donde me perdí completamente, no sabía por donde podría comenzar o como podría comenzarlo, primero quiero decir que este fue con ayuda con la IA, pq no entendí como o que es lo que debería buscar, con ayuda de la IA pude comenzar a hacer, busqué formas, consulté con la IA, hasta que pude.

## Ejercicio 10: Corrección de API defectuosa

- **Archivos:** `ejercicio10/app.cjs`, `ejercicio10/schema.sql`, `ejercicio10/init.cjs` y `ejercicio10/app_defectuosa.cjs`.
- **Base de datos:** `ejercicio10/etiquetas.sqlite`
- **Preparación y ejecución**, desde la raíz:

  ```bash
  node ejercicio10/init.cjs
  node ejercicio10/app.cjs
  ```

- **Puerto:** 3010.
- **Rutas:** `GET /api/etiquetas?buscar=...`, `POST /api/etiquetas`, `PATCH /api/etiquetas/:id` y `DELETE /api/etiquetas/:id`.
- **Validaciones y errores:** nombre no vacío e ID entero positivo; registro duplicado: `409`; entradas inválidas: `400`; IDs inexistentes: `404`; error inesperado: `500`. `DELETE` exitoso responde `204` sin cuerpo.
- **Pruebas:** registrar y buscar `D'Angelo`, intentar duplicarlo, actualizar y eliminar el ID 999, enviar nombre inválido y hacer una petición correcta después de un error. `app_defectuosa.cjs` se conserva sin modificar.
- **Evidencias:** `evidencias/ejercicio10/`, con solicitudes y respuestas de Thunder Client.
- **Dificultad y solución:** Este ejercicio me dió mas batalla que el anterior, busqué como hacerlo con IA, pero al momento de querer correrlo, no me acordaba de que tenia que copiar los archivos de material de apoyo, y queria arrancar con el proyecto en sí, entonces volví a leer todo :), y bueno, fue paso por paso, fue laborioso tener que manejar entre PACTH, GET y POST porque no me daban los resultados y tener que cambiar entre uno y otro fue algo que me costó entender e implementar, pero creo que salió todo bien, al final un poco de problemas ya que pasar al DELETE y tener etiquetas/999 y despues tenia que quitar /999 y pasar a /etiquetas, no lo entendí bien hasta que repetí el proceso varias veces.

## Evidencias y resultados observados

Organización sugerida:

```text
evidencias/
  ejercicio01/
  ejercicio02/
  ejercicio03/
  ejercicio04/
  ejercicio05/
  ejercicio06/
  ejercicio07/
  ejercicio08/
  ejercicio09/
  ejercicio10/
```

En los ejercicios con API, guarda una colección de Thunder Client organizada por ejercicio y exporta la colección o entrega solicitudes equivalentes. Agrega capturas o una tabla de entrada, resultado esperado y resultado observado, incluyendo código HTTP y cuerpo de respuesta. En los ejercicios de SQLite, guarda salidas de terminal o consultas de demostración.


El preparador de bases no sobrescribe archivos existentes. Para repetir los ejercicios desde datos iniciales, utiliza una ruta de base distinta y configura el script correspondiente para esa ruta.

## Uso de inteligencia artificial

Se utilizó ChatGPT como apoyo para interpretar las instrucciones, proponer código y preparar casos de prueba.