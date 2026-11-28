import {useState} from 'react'
import Encabezado from './components/Encabezado.jsx'
import ListaCosas from './components/ListaCosas.jsx'
import { materialesIniciales } from './data/materiales.js'

function App() {
  const [materiales] = useState(materialesIniciales)

  return (
    <div className="aplicacion">
      <Encabezado />

      <main className="contenido">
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