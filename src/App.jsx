import { Route, Routes } from 'react-router-dom'

import Navbar from "./componentes/Navbar"
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import GrainBackground from './componentes/GrainBackground'
import About from './pages/About'
import Gifts from './pages/Gifts'
import Offer from './pages/Offer'


const App = () => {
  return (
    <div className="min-h-screen text-white ">
      <GrainBackground />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/gifts" element={<Gifts />} />
        <Route path="/offers" element={<Offer />} />
        <Route path="/about" element={<About />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App