import Header from './common/Header'
// import Login from './common/Header/Login'
import Setting from './components/Settings/Setting'
import Profile from './components/Settings/Profile'
import { Route, Routes } from 'react-router'
import UpdatePassword from './components/Settings/UpdatePassword'
import Footer from './common/Footer'
import DashBoard from './components/DashBoard'
import PostRequest from './components/PostRequest/PostRequest'
import ProtectedRoute from './context/ProtectedRoute '
import GetYourPostRequest from './components/PostRequest/GetYourPostRequest'
import GetRequest from './components/GetRequest/GetRequest'
import EditRequest from './components/PostRequest/EditRequest'
const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<DashBoard/>} />
        <Route path="/settings" element={<ProtectedRoute><Setting /></ProtectedRoute>} />
        <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path='/updatepassword' element={<ProtectedRoute><UpdatePassword/></ProtectedRoute>} />
        <Route path='/postrequest' element={<ProtectedRoute><PostRequest/></ProtectedRoute>}/>
        <Route path='/getyourpostrequest' element={<ProtectedRoute><GetYourPostRequest/></ProtectedRoute>}/>
        <Route path='/getAllRequest'  element={<ProtectedRoute><GetRequest/></ProtectedRoute>}/>
        <Route path='/edit-request'  element={<ProtectedRoute><EditRequest/></ProtectedRoute>}/>

      </Routes>
      <Footer/>
    </>
  )
}

export default App;