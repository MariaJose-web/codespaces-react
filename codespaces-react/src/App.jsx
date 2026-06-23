import { useState } from 'react'
import './App.css'
import MostrarOcultar from './components/MostraOcultar'
import GenreSelect from './components/GenreSelect'

function App() {
  const genres = [
    'Acción', 'Comedia', 'Drama', 'Fantasía', 'Ciencia ficción',
    'Terror', 'Romance', 'Aventura', 'Animación', 'Documental'
  ]

  return (
    <>
      <h1>Mi App React</h1>
      <MostrarOcultar></MostrarOcultar>
      <section style={{ marginTop: 20 }}>
        <GenreSelect options={genres} />
      </section>
    </>
  )
}

export default App
