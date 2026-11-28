import {useEffect,useState} from 'react'
import Encabezado from './components/Encabezado.jsx'
import Descripcion from './components/Descripcion.jsx'
import Formulario from './components/Formulario.jsx'
import Filtros from './components/Filtros.jsx'
import ListaCosas from './components/ListaCosas.jsx'
import DetalleMaterial from './components/DetalleMaterial.jsx'
import { materialesIniciales } from './data/materiales.js'
import { cargarMateriales, guardarMateriales } from './utils/almacenamiento.js'
import {crearId, disponible,filtrarMaterial} from './utils/materiales.js'

const filtrosIniciales = {
  busqueda: '',
  categoria: 'Todas',
  soloDisponibles: false,
}

function App() {
  const [materiales,setMateriales] = useState(cargarMateriales)
  const [filtros,setFiltros] = useState(filtrosIniciales)
  const [idSeleccionado,setIdSeleccionado] = useState(null)
  const [versionForm, setVersionForm] = useState(0)

  useEffect(() =>{
    guardarMateriales(materiales)
  }),[materiales]

  const materialesFiltrados = filtrarMaterial(materiales,filtros)
  const totalDisponibles = materiales.filter(disponible).length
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

  const reiniciarFormulario = () => {
    setMateriales(materialesIniciales)
    limpiarfiltros()
    setIdSeleccionado(null)
    setVersionForm((version ) => version + 1)
  }

  return (
    <div className="aplicacion">
      <Encabezado  onRestablecer={reiniciarFormulario} />

      <Descripcion
        total={materiales.length}
        disponibles={totalDisponibles}
        reservados={materiales.length - totalDisponibles}
        resultados={materialesFiltrados.length}
      />

      <main className="contenido">
        <Formulario
          key={versionForm}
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