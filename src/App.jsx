import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import EMI from './pages/EMI'

const App = () => {
 
  return (
    <>
    <Header />
    <Routes>
      <Route path='/emi' element={<EMI />} />
</Routes>
    </>
  )
}

export default App

