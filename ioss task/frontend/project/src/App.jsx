import { useState } from 'react'
import Header from './pages/Header'
import Footer from './pages/Footer'
import {Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './pages/Home'

function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
      </Routes>
    <Footer/> 
    </>
  )
}

export default App
