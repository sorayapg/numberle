function Casilla({ numero, estado = '', activa, onCambio, etiqueta }) {

    // Retroceso en una casilla vacía: el cursor va a la anterior
    function manejarRetroceso(evento) {

        // Si pulsamos Backspace y la casilla está vacía,
        // retrocedemos a la casilla anterior
        if (evento.key === 'Backspace' && evento.target.value === '') {

            // Buscamos el contenedor de la casilla actual
            const contenedor = evento.target.closest('.contenedor-casilla')

            // Localizamos el input del contenedor anterior
            const anterior = contenedor?.previousElementSibling?.querySelector('input')

            // Movemos el cursor si existe una casilla anterior
            anterior?.focus()
        }
    }
  
  return (
    <span className="contenedor-casilla">

    {/* Casilla en la que el jugador escribe una letra */}
    <input
        className={`casilla ${estado}`}
        value={numero}
        maxLength={1}
        disabled={!activa}
        onChange={onCambio}
        onKeyDown={manejarRetroceso}
        aria-label={etiqueta}
        onFocus={(evento) => evento.target.select()}
    />

    </span>
    
  )
}

export default Casilla
