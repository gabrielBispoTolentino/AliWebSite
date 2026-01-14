import { useState } from 'react'
import './App.css'
import TopBar from './componentes/topBar';
import { Routes, Route } from 'react-router-dom';
import Home from './componentes/home';
import Sobre from './componentes/sobre';
import Contato from './componentes/contatos';
import Projetos from './componentes/projetos';
function App() {
  const [count, setCount] = useState(0)
  const [img1, setImg1] = useState('/images/ALISON-ART1.jpeg');
  const [img2, setImg2] = useState('/images/ALISON-ART2.jpeg');

  return (
    <>
    <TopBar />
    <Routes>
      <Route path='/' element ={<Home />} />
      <Route path='/sobre' element ={<Sobre />} />
      <Route path='/projetos' element ={<Projetos />} />
      <Route path='/contato' element ={<Contato />} />
    </Routes>
    </>
  )
}

export default App
