// 1. Una función declarada con function que reciba un material y devuelva un texto con su nombre y ubicación.
export function descripcionMateriales(material) {
    return `${material.nombre}, ubicado en ${material.ubicacion}`
}

// 2. Una función flecha con retorno implícito que indique si un material está disponible.
export const disponible = (material) => !material.reservado

// 3. Una función flecha con bloque y return explícito que normalice un texto: quitar espacios al principio y al final
// y convertirlo a minúsculas.
export const normalizar = (texto) => {
    return texto.trim().toLowerCase()
}