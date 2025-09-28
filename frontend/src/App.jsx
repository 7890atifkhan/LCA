import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import HowItWorks from './pages/HowItWorks'
import DashboardDemo from './pages/DashboardDemo'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how" element={<HowItWorks />} />
          <Route path="/dashboard" element={<DashboardDemo />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
