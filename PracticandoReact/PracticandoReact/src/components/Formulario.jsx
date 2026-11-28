import {useState} from 'react'
import {categorias} from '../data/materiales.js'
import {duplicados, normalizar} from '../utils/materiales.js'

const formvacio ={
    nombre: '',
    descripcion: '',
    categoria: '',
    ubicacion: '',
}

function Formulario({materiales, onAgregar}) {
    const [campos, setCampos] = useState(formvacio)
    const [mensaje, setMensaje] = useState(null)

    const manejarCambio = (e) =>{
        const {name,value} = e.target
        setCampos((actuales) => ({...actuales, [name]: value}))
        setMensaje(null)
    }

    const manejarEnvio = (e) =>{
        event.preventDefault()
         
        const Vacios = Object.values(campos).some(
            (valor) => normalizar(valor) === '',
        )
        if (Vacios) {
            setMensaje({
                tipo: 'error',
                texto: 'Todos los campos son obligatorios',
            })
            return
        }

        if (duplicados(materiales, campos)) {
            setMensaje({
                tipo: 'error',
                texto: 'Ya existe un material con el mismo nombre y ubicación',
            })
            return
        }

        const datos ={
            nombre: campos.nombre.trim(),
            descripcion: campos.descripcion.trim(),
            categoria: campos.categoria,
            ubicacion: campos.ubicacion.trim(),
        }
        onAgregar(datos)
        setCampos(formvacio)
        setMensaje({tipo: 'exito', texto: `Material ${datos.nombre} agregado correctamente`})
    }

    return (
    <section className="panel">
      <h2>Registrar material</h2>
      <form onSubmit={manejarEnvio} noValidate>
        <label>
          Nombre
          <input name="nombre" value={campos.nombre} onChange={manejarCambio} />
        </label>

        <label>
          Descripción
          <textarea
            name="descripcion"
            rows="3"
            value={campos.descripcion}
            onChange={manejarCambio}
          />
        </label>

        <label>
          Categoría
          <select name="categoria" value={campos.categoria} onChange={manejarCambio}>
            <option value="">Selecciona una categoría</option>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </select>
        </label>

        <label>
          Ubicación
          <input name="ubicacion" value={campos.ubicacion} onChange={manejarCambio} />
        </label>

        <button type="submit" className="principal">Registrar</button>
      </form>

      {mensaje && (
        <p
          className={`mensaje ${mensaje.tipo}`}
          role={mensaje.tipo === 'error' ? 'alert' : 'status'}
        >
          {mensaje.texto}
        </p>
      )}
    </section>
  )
}


export default Formulario