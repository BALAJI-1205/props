import React from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Container from './Components/Container'
import Communication from './Components/Communication'
const App = () => {
  return (
    <>
    <header>
      <NavBar/>
      </header>
      <main>
        <Routes>
          <Route path='/' element={<Home/>}/>
           <Route path='/about' element={<About/>}/>
           <Route path='/container' element={<Container/>}/>
        </Routes>
<Communication/>
      </main>
        
        </>
  )
}

export default App