import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Home } from '../pages/Home'
import { Personajes } from '../pages/Personajes'
import { PokemonProvider } from '../contexts/PokemonContext'

function App() {

  return (
    <>

      <BrowserRouter>
        <PokemonProvider>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/personajes' element={<Personajes />} />
          </Routes>
        </PokemonProvider>
      </BrowserRouter>
    </>
  )
}

export default App
