import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Work from './Pages/Work'
import About from './Pages/About'
import Admin from './Pages/Admin'

export default function App() {
  return (
    <main>
      <BrowserRouter>
        <div>
          <Navbar />

          <Routes>
            <Route path='/' element={<Work />} />
            <Route path='/about' element={<About />} />
            <Route path='/admin' element={<Admin />} />
          </Routes>
        </div>
      </BrowserRouter>
    </main>
  )
}
