import {useState} from 'react'
import Encabezado from './components/Encabezado.jsx'
import Formulario from './components/Formulario.jsx'
import Filtros from './components/Filtros.jsx'
import ListaCosas from './components/ListaCosas.jsx'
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

  const materialesFiltrados = filtrarMaterial(materiales,filtros)

  const agregarMaterial = (datos) => {
    const nuevoMaterial = {...datos,id:crearId(),reservado:false}
    setMateriales((actuales) => [...actuales,nuevoMaterial])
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
          <ListaCosas materiales={materiales}/>
        </div>
      </main>
    </div>
  )
}

export default App