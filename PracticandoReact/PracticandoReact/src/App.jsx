import {useState} from 'react'
import Encabezado from './components/Encabezado.jsx'
import Formulario from './components/Formulario.jsx'
import Filtros from './components/Filtros.jsx'
import ListaCosas from './components/ListaCosas.jsx'
import DetalleMaterial from './components/DetalleMaterial.jsx'
import { materialesIniciales } from './data/materiales.js'
import {crearId, filtrarMaterial} from './utils/materiales.js'

const filtrosIniciales = {
  busqueda: '',
  categoria: 'Todas',
  soloDisponibles: false,
}

function App() {
  const [materiales,setMateriales] = useState(materialesIniciales)
  const [filtros,setFiltros] = useState(filtrosIniciales)
  const [idSeleccionado,setIdSeleccionado] = useState(null)

  const materialesFiltrados = filtrarMaterial(materiales,filtros)
  const materialSeleccionado = materiales.find((material) => material.id === idSeleccionado)

  const agregarMaterial = (datos) => {
    const nuevoMaterial = {...datos,id:crearId(),reservado:false}
    setMateriales((actuales) => [...actuales,nuevoMaterial])
  }

  const cambiarReserva = (id) => {
    setMateriales((actuales) =>
      actuales.map((material) =>
        material.id === id
          ? { ...material, reservado: !material.reservado }
          : material,
      ),
    )
  }

  const limpiarfiltros = () => setFiltros(filtrosIniciales)

  return (
    <div className="aplicacion">
      <Encabezado />

      <main className="contenido">
        <Formulario
          materiales={materiales}
          onAgregar={agregarMaterial}/>

        <div className="catalogo">
          <Filtros
            filtro={filtros}
            onCambiar={setFiltros}
            onLimpiar={limpiarfiltros}          
          />
          <ListaCosas 
            materiales={materialesFiltrados}
            idSeleccionado={idSeleccionado}
            onVerDetalle={setIdSeleccionado}
            onCambiarReserva={cambiarReserva}
          />
        </div>

        <DetalleMaterial
          idSeleccionado={idSeleccionado}
          material={materialSeleccionado}
          onCerrar={() => setIdSeleccionado(null)}
          onCambiarReserva={cambiarReserva}
        />
      </main>
    </div>
  )
}

export default App