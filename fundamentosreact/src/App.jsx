import { useState } from 'react'
import foto from './assets/persona.png'
import Header from './components/header'
import Perfil from './components/perfil'
import Cursos from './components/cursos'
import Footer from './components/footer'
import './App.css'

function App() {
  return (
    <>
    <div className="contenedor">
        <Header/>
        <Perfil/>
        <Cursos/>
    </div>
        <Footer/>
    </>
  )
}

export default App