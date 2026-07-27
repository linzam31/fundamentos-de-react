import { useState } from 'react'
import foto from './assets/persona.png'
import Header from './components/header'
import Perfil from './components/perfil'
import './App.css'

function App() {
  return (
    <>
    <div className="contenedor">
        <Header/>
        <Perfil/>
    </div>
 
    <div className="tarjeta">
      <h1>HOJA DE VIDA APRENDIZ</h1>

      <p className="subtitulo">
        Daniela Zambrano - Análisis y Desarrollo de Software
      </p>

      <img src={foto} alt="Foto de perfil" />

      <div className="bloque-texto">
        <h3>Información Personal</h3>

        <p><strong>Nombre:</strong> Lin Sai Daniela Zambrano Hernández</p>

        <p><strong>Edad:</strong> 20 años</p>

        <p><strong>Ciudad:</strong> Bogotá</p>

        <p><strong>Correo:</strong> linzambrano16@gmail.com</p>

        <p><strong>Programa:</strong> Análisis y Desarrollo de Software</p>
      </div>

      <div className="bloque-texto">
        <h3>Cursos realizados</h3>

        <ul>
          <li>English Does Work Level 1</li>
          <li>English Does Work Level 2</li>
          <li>English Does Work Level 3</li>
        </ul>
      </div>

      <div className="bloque-texto">
        <h3>Objetivo profesional</h3>

        <p>
          Deseo aprender React porque es una tecnología muy utilizada para crear
          aplicaciones web modernas e interactivas. Me gustaría utilizarlo en
          proyectos de desarrollo de software para construir interfaces
          dinámicas, atractivas y fáciles de usar.
        </p>
      </div>

      <button>Conoce más sobre mí</button>
    </div>
    </>
  )
}

export default App