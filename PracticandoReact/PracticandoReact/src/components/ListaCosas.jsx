import TarjetaMaterial from './TarjetaMaterial.jsx'

function ListaCosas({ materiales, idSeleccionado, onVerDetalle, onCambiarReserva }) {
  if (materiales.length === 0) {
    return <p className="vacio">No hay materiales que coincidan con los filtros</p>
  }

  return (
    <ul className="lista">
      {materiales.map((material) => (
        <li key={material.id}>
          <TarjetaMaterial
            material={material}
            seleccionado={material.id === idSeleccionado}
            onVerDetalle={onVerDetalle}
            onCambiarReserva={onCambiarReserva}
          />
        </li>
      ))}
    </ul>
  )
}

export default ListaCosas