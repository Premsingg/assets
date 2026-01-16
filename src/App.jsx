import React, {useState} from 'react'
import Navbar from './components/Navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/coin/Home'
import Coin from './pages/Home/coin/Coin'
import Footer from './components/Navbar/Footer/Footer'
import LoginPopup from './components/LoginPopup'
const App = () => {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <>
      {/* 1. Login Popup Overlay */}
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      
      <div className='app'>
        {/* 2. Navbar - Passing setShowLogin to trigger the popup from the button */}
        <Navbar setShowLogin={setShowLogin} />

        {/* 3. Page Routes */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/coin/:coinId' element={<Coin />} />
        </Routes>

        {/* 4. Footer */}
        <Footer />
      </div>
    </>
  )
}

export default App