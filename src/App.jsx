import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ListPokemon from './views/listpokemon'
import DetailPokemon from './views/detail/detail'



export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ListPokemon />} />
        <Route path='/detail/:id' element={<DetailPokemon />} />
      </Routes>
    </BrowserRouter>

  )
}

