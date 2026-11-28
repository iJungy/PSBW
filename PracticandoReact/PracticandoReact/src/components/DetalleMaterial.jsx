import { descripcionMateriales, disponible } from '../utils/materiales.js'

function DetalleMaterial({ idSeleccionado, material, onCerrar, onCambiarReserva }) {
  let contenido

  if (idSeleccionado === null) {
    contenido = <p>Selecciona un material para consultar sus datos</p>
  } else if (!material) {
    contenido = <p>El material seleccionado ya no existe.</p>
  } else {
    contenido = (
      <>
        <p>{descripcionMateriales(material)}</p>
        <dl>
          <dt>Identificador</dt><dd>{material.id}</dd>
          <dt>Nombre</dt><dd>{material.nombre}</dd>
          <dt>Descripción</dt><dd>{material.descripcion}</dd>
          <dt>Categoría</dt><dd>{material.categoria}</dd>
          <dt>Ubicación</dt><dd>{material.ubicacion}</dd>
          <dt>Disponibilidad</dt>
          <dd>{disponible(material) ? 'Disponible' : 'Reservado'}</dd>
        </dl>
        <button type="button" className="principal" onClick={() => onCambiarReserva(material.id)}>
          {disponible(material) ? 'Reservar' : 'Liberar'}
        </button>
      </>
    )
  }

  return (
    <aside className="panel detalle" aria-label="Detalle del material">
      <h2>Detalle</h2>
      {contenido}
      {idSeleccionado !== null && (
        <button type="button" onClick={onCerrar}>Cerrar detalle</button>
      )}
    </aside>
  )
}

export default DetalleMaterial