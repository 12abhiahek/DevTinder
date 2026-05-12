import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Body from './components/body'

function App() {
 

  return (
    <>
    <BrowserRouter basename="/">
    <Routes>
      <Route path="/" element={<Body />} />
    </Routes>

    </BrowserRouter>
    </>
  )
}

export default App
