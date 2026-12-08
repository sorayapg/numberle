import { useState, useEffect } from "react";
import Casilla from "./components/Casilla";
import Teclado from './components/Teclado.jsx';

const filas = 6;
const columnas = 4;

//Lista de posibles soluciones, todos de cuatro numeros 
const solucion = [
  [1, 2, 3, 4], 
  [2, 3, 4, 5],
  [3, 4, 5, 6],
  [4, 5, 6, 7],
  [5, 6, 7, 8],
  [4, 4, 5, 6]
];

// Selecciona un numeroaleatorio de la lista
function numeroSecreto(anterior) {
  const opciones = solucion.filter((numero) => numero !== anterior);
  const indice = Math.floor(Math.random() * opciones.length);
  return opciones[indice];
}

// Crea un tablero vacío: 6 filas de 5 letras en blanco
function tableroVacio() {
  const tablero = [];
  for (let f = 0; f < filas; f++) {
    tablero.push(Array(columnas).fill(""));
  }
  return tablero;
}

// Calcula los colores de una fila completa en dos pasadas
function estadosFila(fila, solucion) {
  // Todas los numeros empiezan como ausentes
  const estados = Array(columnas).fill("ausente");

  //Copiamos los numeros de la solución para llevar su control

  const disponibles = solucion.slice();

  // PRIMERA PASADA: buscamos numeros en la posición correcta
  for (let i = 0; i < columnas; i++) {
    // Si el número en la posición i coincide con la solución, lo marcamos como correcto
    if (fila[i] === solucion[i]) {

      // Marcamos el numero como correcto
      estados[i] = "correcta";

      // Ese número ya está utilizado y no puede contarse otra vez
      disponibles[i] = null;
    }
  }

  // SEGUNDA PASADA: buscamos letras presentes en otra posición
  for (let i = 0; i < columnas; i++) {
    // Los numeros correctos ya están comprobadas
    if (estados[i] === "ausente") {

      // Buscamos si el número está presente en otra posición de la solución
      const indice = disponibles.indexOf(fila[i]);

      // Si encontramos el número en otra posición, lo marcamos como presente
      if (indice !== -1) {

        // Marcamos el número como presente
        estados[i] = "presente";

        // Marcamos el número como utilizado para no contarlo otra vez
        disponibles[indice] = null;
      }
    }
  }

  return estados;
  
}

function App() {
  // Guarda las letras introducidas en el tablero
  const [intentos, setIntentos] = useState(tableroVacio());

  // Indica la fila en la que estamos jugando
  const [activaFila, setActivaFila] = useState(0);

  // Guarda la columna en la que escribirá el teclado en pantalla
  const [columnaActual, setColumnaActual] = useState(0)

  // Guarda la palabra secreta elegida aleatoriamente para cada partida
  const [solucion, setSolucion] = useState(numeroSecreto);

  // Guarda el mensaje de aviso cuando el intento está incompleto
  const [aviso, setAviso] = useState('')

  function cambiarNumero(filaIndex, columnaIndex, evento) {
    const valor = evento.target.value;
    if (!/^[0-9]?$/.test(valor)) return;
    const numero = valor === "" ? "" : Number(valor);

    // Copiamos el tablero, cambiamos la copia y la guardamos
    const nuevoIntentos = intentos.map((fila) => [...fila]);
    nuevoIntentos[filaIndex][columnaIndex] = numero;
    setIntentos(nuevoIntentos);

    // Al escribir un dígito, buscamos el input de la siguiente casilla.
    if (valor !== "") {
      const contenedor = evento.target.closest(".contenedor-casilla");
      const siguiente = contenedor?.nextElementSibling?.querySelector("input");
      siguiente?.focus();
    }
  }

  function manejarTecla(tecla) {
    // No permitimos escribir si la partida ha terminado
    if (terminada) return;

    // Buscamos la primera casilla vacía de la fila actual
    const fila = intentos[activaFila].findIndex(
      (numero) => numero === ''
    )

    // Si la fila está completa, no añadimos más números
    if (fila === -1) return;

    // Creamos una copia del tablero para actualizarlo
    const nuevoIntentos = intentos.map((fila) => [...fila]);

    // Colocamos la letra en la casilla encontrada
    nuevoIntentos[activaFila][fila] = Number(tecla);

    // Actualizamos el tablero
    setIntentos(nuevoIntentos);


  }

  function comprobar(evento) {
    // Evita que el navegador recargue la página al enviar el formulario
    evento.preventDefault();

    // No permite comprobar si la partida ha terminado
    if (terminada) return;

    // Comprueba si faltan numeros en la fila actual
    if (intentos[activaFila].includes("")) {
      // Muestra un aviso al jugador
      setAviso('Faltan números')
      return
    }

    setActivaFila(activaFila + 1);
  }

  // Reinicia el juego para comenzar una nueva partida
  function nuevaPartida() {
    setSolucion(numeroSecreto(solucion));
    setColumnaActual(0);
    setAviso("");
    // Vacía todas las casillas del tablero
    setIntentos(tableroVacio());

    // Vuelve a activar la primera fila
    setActivaFila(0);
  }

  // Obtiene el ultimo numero comprobado
  const ultimaFilaComprobada =
    activaFila > 0 ? intentos[activaFila - 1].join("") : "";

  // Comprueba si hemos acertado el numero secreto
  const acertado = ultimaFilaComprobada === solucion.join("");

  // La partida termina si acertamos o agotamos los seis intentos
  const terminada = acertado || activaFila === filas;

  // Coloca automáticamente el cursor en la primera casilla activa
  useEffect(() => {
    document.querySelector(".casilla:enabled")?.focus();
  }, [activaFila]);

  return (
    <form className="juego" onSubmit={comprobar}>
      <h1>Numberle</h1>

      {/* Dibuja las seis filas del tablero */}
      <div className="tablero">
        {intentos.map((fila,f) => (
          <div className="fila" key={f}>
            {fila.map((numero, c) => (
              <Casilla
                key={c}
                numero={numero}
                etiqueta={`Fila ${f + 1}, columna ${c + 1}, ${
                  numero ? `Número ${numero}` : `vacía`
                }, ${
                  f < activaFila 
                  ? {
                    correcta: 'posición correcta',
                    presente: 'número presente en otra posición',
                    ausente: 'número ausente'
                  }[estadosFila(fila, solucion)[c]]
                  : 'sin comprobar'
                }`}
                estado={
                  f < activaFila 
                    ? estadosFila(fila, solucion)[c]
                    : ''
                }
                activa={!terminada && f === activaFila}
                onCambio={(evento) => cambiarNumero(f, c, evento)}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Leyenda accesible: explica los resultados sin depender solo del color */}
      <p className="leyenda">
        ✓ Posición correcta · ~ Otra posición · ✕ numero ausente
      </p>

      {/* Teclado en pantalla para introducir números con el ratón */}
      {!terminada && (
        <Teclado onTecla={manejarTecla} />
      )}

      {/* Muestra un aviso si la fila está incompleta */}
      {aviso && (
        <p className="mensaje" role="status">
          {aviso}
        </p>
      )}

      {/* Muestra el resultado final o el botón Comprobar */}
      {terminada ? (
        <>
          <p className="mensaje" role="status">
            {acertado
              ? "¡Enhorabuena, has acertado!"
              : `El número era ${solucion.join("")}`}
          </p>
          <button className="boton" type="button" onClick={nuevaPartida}>
            Nueva partida
          </button>
        </>
      ) : (
        <button className="boton" type="submit">
          Comprobar
        </button>
      )}
    </form>
  );
}

export default App;
