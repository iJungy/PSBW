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

export const duplicados = (materiales, nuevo) =>{
    materiales.some(
        (material) => 
            normalizar(material.nombre) === normalizar(nuevo.nombre) &&
            normalizar(material.ubicacion) === normalizar(nuevo.ubicacion),
    )
}

export const filtrarMaterial = (materiales,filtro) =>{
    const busqueda = normalizar(filtro.busqueda)

    return materiales.filter((material) =>{
        const cNombre = normalizar(material.nombre).includes(busqueda)
        const cCategoria = filtro.categoria === 'Todas' || material.categoria === filtro.categoria
        const cDisponibilidad = !filtro.soloDisponibles || disponible(material)

        return cNombre && cCategoria && cDisponibilidad
    })
}

export const crearId = () => `math-${Date.now()} - ${Math.random().toString(36).slice(2,8)}`