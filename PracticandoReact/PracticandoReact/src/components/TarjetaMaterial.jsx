import { disponible } from '../utils/materiales.js'

function TarjetaMaterial({ material, seleccionado, onVerDetalle, onCambiarReserva }) {
  const { id, nombre, categoria, ubicacion } = material
  const esdisponible = disponible(material)

  return (
    <article className={seleccionado ? 'tarjeta seleccionada' : 'tarjeta'}>
      <h3>{nombre}</h3>
      <p>Categoría: {categoria}</p>
      <p>Ubicación: {ubicacion}</p>
      <p className={esdisponible ? 'estado disponible' : 'estado reservado'}>
        {esdisponible ? 'Disponible' : 'Reservado'}
      </p>
      <div className="acciones">
        <button type="button" onClick={() => onVerDetalle(id)}>Ver detalle</button>
        <button type="button" className="principal" onClick={() => onCambiarReserva(id)}>
          {esdisponible ? 'Reservar' : 'Liberar'}
        </button>
      </div>
    </article>
  )
}

export default TarjetaMaterial