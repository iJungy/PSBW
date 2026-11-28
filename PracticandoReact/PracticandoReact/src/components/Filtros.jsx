import {categorias} from '../data/materiales.js'

function Filtros({filtro, onCambiar, onLimpiar}) {
    const actualizar = (propiedad, valor) => onCambiar({...filtro,[propiedad]: valor})

    return (
    <section className="panel filtros">
      <h2>Buscar y filtrar</h2>

      <label>
        Buscar por nombre
        <input
          type="search"
          value={filtro.busqueda}
          onChange={(e) => actualizar('busqueda', e.target.value)}
        />
      </label>

      <label>
        Filtrar por categoría
        <select
          value={filtro.categoria}
          onChange={(e) => actualizar('categoria', e.target.value)}
        >
          <option value="Todas">Todas</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>{categoria}</option>
          ))}
        </select>
      </label>

      <label className="casilla">
        <input
          type="checkbox"
          checked={filtro.soloDisponibles}
          onChange={(e) => actualizar('soloDisponibles', e.target.checked)}
        />
        Solo disponibles
      </label>

      <button type="button" onClick={onLimpiar}>Limpiar filtros</button>
    </section>
  )
}

export default Filtros