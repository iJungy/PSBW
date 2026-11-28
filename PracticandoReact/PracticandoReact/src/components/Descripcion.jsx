function Descripcion({ total, disponibles, reservados, resultados }) {
  return (
    <section className="resumen" aria-label="Resumen">
      <dl>
        <div><dt>Registrados</dt><dd>{total}</dd></div>
        <div><dt>Disponibles</dt><dd>{disponibles}</dd></div>
        <div><dt>Reservados</dt><dd>{reservados}</dd></div>
        <div><dt>Resultados</dt><dd>{resultados}</dd></div>
      </dl>

      <p>
        {reservados > 0
          ? 'Hay materiales reservados en el taller.'
          : 'Ningún material está reservado.'}
      </p>

      {disponibles === 0 && (
        <p className="aviso">No hay materiales disponibles por el momento.</p>
      )}
    </section>
  )
}

export default Descripcion