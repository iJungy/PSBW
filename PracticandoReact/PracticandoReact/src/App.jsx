import {useState} from 'react'
import Encabezado from './components/Encabezado.jsx'
import Formulario from './components/Formulario.jsx'
import ListaCosas from './components/ListaCosas.jsx'
import { materialesIniciales } from './data/materiales.js'
import {crearId } from './utils/materiales.js'

function App() {
  const [materiales,setMateriales] = useState(materialesIniciales)

  const agregarMaterial = (datos) => {
    const nuevoMaterial = {...datos,id:crearId(),reservado:false}
    setMateriales((actuales) => [...actuales,nuevoMaterial])
  }

  return (
    <div className="aplicacion">
      <Encabezado />

      <main className="contenido">
        <Formulario
          materiales={materiales}
          onAgregar={agregarMaterial}/>

        <div className="catalogo">
          <ListaCosas
            materiales={materiales}
          />
        </div>
      </main>
    </div>
  )
}

export default App