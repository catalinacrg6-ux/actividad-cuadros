import { useState } from "react"
import "./index.css"

function App() {

  const [fila, setFila] = useState(0)
  const [columna, setColumna] = useState(0)

  function mover(direccion) {

    if (direccion === "izquierda") {

      if (columna > 0) {
        setColumna(columna - 1)
      }

    }

    if (direccion === "derecha") {

      if (columna < 9) {
        setColumna(columna + 1)
      }

    }

    if (direccion === "arriba") {

      if (fila > 0) {
        setFila(fila - 1)
      }

    }

    if (direccion === "abajo") {

      if (fila < 9) {
        setFila(fila + 1)
      }

    }
  }

  return (

    <div className="container">

      <div className="grid">

        {
          [...Array(100)].map((el, i) => {

            const filaActual = Math.floor(i / 10)
            const columnaActual = i % 10

            return (

              <div
                key={i}
                className={
                  fila === filaActual && columna === columnaActual
                    ? "cell seleccionada"
                    : "cell"
                }
              >

              </div>

            )

          })
        }

      </div>

      <div className="buttons">

        <button onClick={() => mover("izquierda")}>
          ←
        </button>

        <button onClick={() => mover("derecha")}>
          →
        </button>

        <button onClick={() => mover("arriba")}>
          ↑
        </button>

        <button onClick={() => mover("abajo")}>
          ↓
        </button>

      </div>

    </div>

  )
}

export default App