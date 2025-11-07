import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Doctors from './pages/Doctors'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import { Footer } from './components/Footer'



const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>


   <Navbar/>  

<Routes>


<Route path='/' element={<Home/>} />
<Route path='/about' element={<About/>} />
<Route path='/services' element={<Services/>} />
<Route path='/doctors' element={<Doctors/>} />
<Route path='/contact' element={<Contact/>} />


</Routes>


<Footer/>


    </div>
  )
}

export default App