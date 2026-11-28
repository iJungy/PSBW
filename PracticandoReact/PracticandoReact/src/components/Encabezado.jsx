function Encabezado({onRestablecer}){
    return(
        <header className="encabezado">
            <div>
                <h1>Ferre</h1>
                <p>Llevele, llevele</p>
            </div>
            <button typer="button" onClick={onRestablecer}>
                Restablecer datos
            </button>
        </header>
    )
}

export default Encabezado