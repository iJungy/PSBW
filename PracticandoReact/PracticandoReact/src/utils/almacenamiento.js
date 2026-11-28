import { materialesIniciales } from '../data/materiales.js'

export const CLAVE_ALMACENAMIENTO = 'segunda-vida-materiales'

// Lee los materiales guardados. Si no hay datos, o no se pueden leer,
// devuelve el arreglo inicial.
export const cargarMateriales = () => {
  try {
    const texto = localStorage.getItem(CLAVE_ALMACENAMIENTO)
    if (texto === null) return materialesIniciales

    const datos = JSON.parse(texto)
    return Array.isArray(datos) ? datos : materialesIniciales
  } catch {
    return materialesIniciales
  }
}

// Devuelve false si el navegador no permite guardar.
export const guardarMateriales = (materiales) => {
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(materiales))
    return true
  } catch {
    return false
  }
}