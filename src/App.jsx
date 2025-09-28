import React from 'react'
import Header from './common/Header/Header'
// import Login from './common/Header/Login'
import Setting from './components/Settings/Setting'
import Profile from './components/Settings/Profile'
import { Route, Routes } from 'react-router'
import UpdatePassword from './components/Settings/UpdatePassword'
import Footer from './common/Header/Footer'
const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<div className='text-center text-3xl font-bold mt-20'>Welcome to CDelivery</div>} />
        <Route path="/settings" element={<Setting />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/updatepassword' element={<UpdatePassword/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App