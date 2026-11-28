# Segunda Vida: banco de materiales para maquetas

Aplicación en React + Vite para registrar, consultar y gestionar materiales recuperados. La reserva es una simulación local: no hay cuentas ni base de datos.

## Instalación y ejecución

Requisitos: Node.js 20.19 o posterior de la rama 20, o 22.12 en adelante, y npm.

```bash
cd PracticandoReact
npm install
npm run dev
```

Abre la dirección que muestre la terminal (normalmente `http://localhost:5173`). Para generar y revisar la versión de producción: `npm run build` y `npm run preview`.

## Estructura

```
src/
├── components/      Encabezado, Resumen, FormularioMaterial, Filtros,
│                    ListaMateriales, TarjetaMaterial, DetalleMaterial
├── data/materiales.js
├── utils/materiales.js
├── utils/almacenamiento.js
├── App.jsx          Coordina el estado
├── App.css
└── main.jsx
```

## Declaración general sobre inteligencia artificial

Se utilizó IA para conocer como crear un proyecto desde cero para resolver la actividad y para hacer el README. Tambien con dudas acerca del cómo guardar los datos localmente.

## Ejercicio 1 · Datos y funciones

1. **¿Qué hace y en qué archivos está?** Define las categorías y seis materiales de cuatro categorías, con identificadores fijos (`mat-01` a `mat-06`). Archivos: `src/data/materiales.js` y `src/utils/materiales.js`.
2. **¿Qué conceptos se utilizaron?** Módulos con `export`/`import`, arreglos de objetos, función declarada (`describirMaterial`), flecha con retorno implícito (`estaDisponible`) y flecha con bloque y `return` (`normalizarTexto`).
3. **¿Qué datos recibe y qué produce?** `describirMaterial` recibe un material y devuelve su nombre y ubicación (se muestra en el detalle). `estaDisponible` recibe un material y devuelve `true` o `false` (tarjetas, detalle, filtro y resumen). `normalizarTexto` recibe un texto y lo devuelve sin espacios en los extremos y en minúsculas (validación y búsqueda).
4. **¿Qué dificultad hubo y cómo se resolvió?** Evitar repetir la misma lógica en varios componentes. Se concentró en funciones auxiliares reutilizables.
5. **¿Se utilizó inteligencia artificial?** En este caso se utilizó para crear el proyecto más que nada, de ahí pregunté que cosas puede eliminar para tener un proyecto limpio y comencé a depurar. 

## Ejercicio 2 · Componentes y props

1. **¿Qué hace y en qué archivos está?** Divide la interfaz en encabezado, resumen, formulario, filtros, lista, tarjeta y detalle. Archivos: `src/App.jsx` y `src/components/`.
2. **¿Qué conceptos se utilizaron?** JSX, composición de componentes, `useState`, props, desestructuración, `map` y `key`.
3. **¿Qué datos recibe y qué produce?** `App` conserva los materiales. `ListaMateriales` recibe el arreglo filtrado y crea una `TarjetaMaterial` por elemento con `key={material.id}`. Cada tarjeta recibe el material y las funciones para pedir cambios, y muestra nombre, categoría, ubicación y disponibilidad.
4. **¿Qué dificultad hubo y cómo se resolvió?** Permitir que un hijo cambie datos sin modificar sus props. `App` entrega funciones (`onVerDetalle`, `onCambiarReserva`) y es quien actualiza el estado. Se usa el `id` como `key` porque no cambia al filtrar, a diferencia del índice.
5. **¿Se utilizó inteligencia artificial?** No.

## Ejercicio 3 · Formulario controlado y validación

1. **¿Qué hace y en qué archivos está?** Registra materiales y valida la entrada. Archivos: `src/components/FormularioMaterial.jsx`, `existeDuplicado` y `crearId` en `src/utils/materiales.js`, y `agregarMaterial` en `src/App.jsx`.
2. **¿Qué conceptos se utilizaron?** Campos controlados (`value` y `onChange`), estado, `preventDefault`, `some`, spread y renderizado condicional.
3. **¿Qué datos recibe y qué produce?** Recibe nombre, descripción, categoría y ubicación. Si hay campos vacíos, solo espacios o un duplicado (mismo nombre y ubicación), muestra un error y conserva lo escrito. Si es válido, agrega el material con id único y `reservado: false`, limpia el formulario y confirma.
4. **¿Qué dificultad hubo y cómo se resolvió?** Detectar duplicados escritos con otras mayúsculas o espacios. Se normalizan ambos textos antes de compararlos. El mismo nombre en otra ubicación sí se acepta.
5. **¿Se utilizó inteligencia artificial?** Sí. Queria entender todo el manejo `manejarEnvio` revisa primero los vacíos y después los duplicados; cada error termina con `return`, por lo que no se agrega nada. El id combina la fecha actual con una parte aleatoria.

## Ejercicio 4 · Búsqueda y filtros

1. **¿Qué hace y en qué archivos está?** Filtra por nombre, categoría y disponibilidad a la vez. Archivos: `src/components/Filtros.jsx`, `filtrarMateriales` en `src/utils/materiales.js` y el estado `filtros` en `src/App.jsx`.
2. **¿Qué conceptos se utilizaron?** Controles controlados, `filter`, `includes`, operadores lógicos y estado derivado.
3. **¿Qué datos recibe y qué produce?** Recibe el arreglo completo y `{ busqueda, categoria, soloDisponibles }`; devuelve un arreglo nuevo con los materiales que cumplen las tres condiciones. Sin coincidencias se muestra el mensaje correspondiente. «Limpiar filtros» restaura los valores iniciales.
4. **¿Qué dificultad hubo y cómo se resolvió?** Combinar criterios opcionales. Cada condición es verdadera cuando su filtro no está activo (búsqueda vacía, «Todas» o casilla desmarcada) y las tres se unen con `&&`. La búsqueda ignora mayúsculas, pero distingue acentos.
5. **¿Se utilizó inteligencia artificial?** Si, busqué como hacer un filtro.

## Ejercicio 5 · Consulta de detalle

1. **¿Qué hace y en qué archivos está?** Muestra todos los datos del material elegido. Archivos: `src/components/DetalleMaterial.jsx` y `src/App.jsx`.
2. **¿Qué conceptos se utilizaron?** Estado con el identificador, `find`, eventos y renderizado condicional.
3. **¿Qué datos recibe y qué produce?** Recibe el id seleccionado y el resultado de `find`. Muestra una invitación a seleccionar, los datos, o un aviso si el id no corresponde a ningún material. Permite cerrar el detalle.
4. **¿Qué dificultad hubo y cómo se resolvió?** Mantener el detalle visible y actualizado aunque un filtro oculte la tarjeta. Se guarda solo el id y se busca en el arreglo completo, no en el filtrado. El caso de id inexistente está contemplado como protección; en el uso normal no ocurre porque no se eliminan materiales individuales y al restablecer se limpia la selección.
5. **¿Se utilizó inteligencia artificial?** No.

## Ejercicio 6 · Reservar y liberar

1. **¿Qué hace y en qué archivos está?** Cambia la disponibilidad desde la tarjeta o el detalle. Archivos: `cambiarReserva` en `src/App.jsx`, `TarjetaMaterial.jsx` y `DetalleMaterial.jsx`.
2. **¿Qué conceptos se utilizaron?** Actualización funcional del estado, `map`, spread, inmutabilidad y operador ternario.
3. **¿Qué datos recibe y qué produce?** Recibe un id. Produce un arreglo nuevo donde solo ese material es un objeto nuevo con `reservado` invertido; tarjeta, detalle, filtro y resumen se recalculan.
4. **¿Qué dificultad hubo y cómo se resolvió?** No mutar el estado. Se usa `{ ...material, reservado: !material.reservado }`. Con «Solo disponibles» activo, la tarjeta reservada desaparece de la lista y reaparece al desactivar el filtro.
5. **¿Se utilizó inteligencia artificial?** No.

## Ejercicio 7 · Resumen y mensajes

1. **¿Qué hace y en qué archivos está?** Muestra total, disponibles, reservados y resultados. Archivos: `src/components/Resumen.jsx` y `src/App.jsx`.
2. **¿Qué conceptos se utilizaron?** Valores derivados, `filter`, `length`, ternario y `&&`.
3. **¿Qué datos recibe y qué produce?** Recibe cuatro números calculados a partir del arreglo y los filtros. Un ternario alterna entre «Hay materiales reservados» y «Ningún material está reservado»; `disponibles === 0 &&` muestra un aviso.
4. **¿Qué dificultad hubo y cómo se resolvió?** Mantener los totales coherentes. No se guardan contadores en estado: se calculan en cada renderizado. La condición usa `=== 0` para obtener un booleano y no imprimir un `0` en pantalla.
5. **¿Se utilizó inteligencia artificial?** si, con este me ayude en gran parte para como manejar la logica y como entender mejor todo.
## Ejercicio 8 · Persistencia

1. **¿Qué hace y en qué archivos está?** Conserva los materiales al recargar y permite restablecerlos. Archivos: `src/utils/almacenamiento.js` y `src/App.jsx`.
2. **¿Qué conceptos se utilizaron?** `localStorage`, `JSON.stringify`, `JSON.parse`, `useEffect`, inicialización diferida de `useState` y `try/catch`.
3. **¿Qué datos recibe y qué produce?** Al iniciar lee el texto guardado y lo convierte en arreglo; si no existe o no es válido, usa los seis iniciales. Cada cambio se guarda como JSON. «Restablecer» recupera los seis originales y limpia selección, filtros, formulario y mensajes.
4. **¿Qué dificultad hubo y cómo se resolvió?** No sobrescribir los datos guardados antes de leerlos. `useState(cargarMateriales)` lee durante la inicialización, antes de que se ejecute el efecto. Para limpiar el formulario se cambia su `key`, lo que lo monta de nuevo.
5. **¿Se utilizó inteligencia artificial?** Aquí realmente la mayoria la resolvia la IA ya que no entendia como hacerlo para guardar los datos, pero creo que sigue sin funcionar al 100.

## Explicaciones adicionales

**¿Qué llega por props y qué se conserva en estado?**
En `App` se conservan `materiales`, `filtros`, `idSeleccionado` y `versionFormulario`. El formulario conserva sus `campos` y su `mensaje`. Por props llegan los datos que cada hijo muestra (material, lista filtrada, totales, filtros) y las funciones para solicitar cambios.

**¿Por qué filtrar no debe eliminar materiales del arreglo original?**
Un filtro solo cambia lo que se ve. Si eliminara elementos, no podrían recuperarse al limpiar los filtros, los totales serían incorrectos y la pérdida se guardaría en `localStorage`.

**¿Por qué actualizar el estado requiere crear nuevos arreglos u objetos?**
React compara referencias para saber si el estado cambió. Si se modifica el mismo objeto, la referencia no cambia y la interfaz o el efecto pueden no actualizarse. `map`, `filter` y spread crean copias y dejan intactos los valores anteriores.

**¿Qué hace el `useEffect` de persistencia y de qué depende?**
Guarda `materiales` en `localStorage` después del primer renderizado y cada vez que cambia el arreglo. Su única dependencia es `[materiales]`; buscar, filtrar o seleccionar no la modifican.

**¿Por qué la interfaz cambia sin recargar y por qué eso no implica un servidor propio?**
React se ejecuta en el navegador: al cambiar el estado vuelve a renderizar y actualiza solo lo necesario en la página. Los datos se guardan en el navegador de cada persona. El servidor de Vite solo entrega los archivos durante el desarrollo; no hay un backend ni una base de datos compartida.

## Comprobaciones

| Caso | Resultado esperado |
| --- | --- |
| Campo con solo espacios | Error y no se agrega |
| Duplicado con otras mayúsculas y misma ubicación | Rechazado |
| Búsqueda, categoría y disponibilidad | Solo lo que cumple todo |
| Consultar y reservar | Se actualizan tarjeta, detalle y resumen |
| Recargar tras registrar y reservar | Se recuperan los cambios |
| Restablecer y recargar | Seis materiales iniciales disponibles |


