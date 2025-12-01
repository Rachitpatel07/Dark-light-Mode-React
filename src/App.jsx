import { BrowserRouter , Routes , Route } from 'react-router-dom'
import './App.css'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Navbar from './components/Navbar.jsx'
// import { useEffect } from 'react'
import {  ThemeProvider } from './contexts/ThemeProvider.jsx'



function App() {


  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  
  )
}

export default App
