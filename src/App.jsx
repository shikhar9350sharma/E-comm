import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Bag from './pages/Bag'
import Contact from './pages/contact'
import Sneaker from './pages/Sneaker'
import './App.css'
import Belt from './pages/Belt'



function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>} />
            <Route path='bag' element={<Bag/>} />
            <Route path='contact' element={<Contact/>} />
            <Route path='sneakers' element={<Sneaker/>} /> 
            <Route path='belt' element={<Belt/>} /> 
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
