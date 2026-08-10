import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Home } from '../pages/Home'
import { Personajes } from '../pages/Personajes'
import { PokemonProvider } from '../contexts/PokemonContext'
import { DetallesPokemon } from '../pages/DetallesPokemon'
import { Favoritos } from '../pages/Favoritos'

function App() {

  return (
    <>

      <BrowserRouter>
        <PokemonProvider>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/personajes' element={<Personajes />} />
            <Route path='/detalle/:id' element={<DetallesPokemon />} />
            <Route path='favorites' element={<Favoritos />} />
          </Routes>
        </PokemonProvider>
      </BrowserRouter>
    </>
  )
}

export default App
