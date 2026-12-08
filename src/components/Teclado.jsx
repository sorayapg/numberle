function Teclado({ onTecla }) {

    // Distribuimos los números en una fila,
    // siguiendo el orden habitual de un teclado español.
  const teclas = [
    ['1', '2', '3'], 
    ['4', '5', '6'], 
    ['7', '8', '9'], 
    ['0']
    ]

  return (
    <div className="teclado">
      {/* Recorremos las filas del teclado */}
      {teclas.map((fila, indice) => (
        <div className="fila-teclado" key={indice}>
            
          {/* Creamos un botón para cada número de la fila */}  
          {fila.map((tecla) => (
            <button
                key={tecla}
                type="button"
                className="tecla"
                onClick={() => onTecla(tecla)}
                aria-label={`Escribir el número ${tecla}`}
            >
                {tecla}
            </button>
          ))}

        </div>
      ))}
    </div>
  )
}

export default Teclado
