import { useState } from 'react'
import Component from './Component'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const jsLogo = " https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png "

function App() {
  const [clicks, setClicks] = useState(0)
  const [nombre, setNombre] = useState('')

  return (
    <div className="app">

      <div className="contador-section">
        <h1 className="contador-titulo">
          Clicks realizados{nombre ? `, ${nombre}` : ''}: {clicks}
        </h1>

        <div className="nombre-input">
          <input
            type="text"
            placeholder="Ingresa tu nombre..."
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="contador-btns">
          <button onClick={() => setClicks(clicks + 1)}>Agregar click</button>
          <button onClick={() => setClicks(clicks - 1)}>Quitar click</button>
          <button onClick={() => setClicks(0)}>Reiniciar contador</button>
        </div>
      </div>

      <div className="cards-grid">
        <Component texto="React" imagen={reactLogo}
          descripcion="React es una biblioteca de JavaScript para construir interfaces de usuario." />
        <Component texto="Vite" imagen={viteLogo}
          descripcion="Vite es una herramienta moderna para desarrollar proyectos frontend rápidamente." />
        <Component texto="JavaScript" imagen={jsLogo}
          descripcion="JavaScript es el lenguaje principal para desarrollo web interactivo." />
      </div>

    </div>
  )
}

export default App