import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Components/Footer'
import LoginPopup from './Components/LoginPopup'


const App = () => {

const [showLogin,setShowLogin] = useState(false)
  
  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
   
    <div className='App'>
      <Navbar setShowLogin={setShowLogin}/>
     
      <Outlet/>
      <Footer/>
    </div>
    </>
  )
}

export default App;