import { createContext, useEffect, useState } from 'react'
// import './App.css'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Login from './components/auth/Login'
import Posts from './components/posts/Posts'
import Navbar from './components/Navbar'
import Signup from './components/auth/Signup'
import Home from "./components/Home.jsx"
import { jwtDecode } from 'jwt-decode'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import EditPost from './components/posts/EditPost.jsx'
import Users from './components/users/Users.jsx'
import Forget from './components/auth/Reset.jsx'
import ConfirmEmail from './components/auth/ConfirmEmail.jsx'
import Reset from './components/auth/Reset.jsx'
export const AuthContext = createContext()
function App() {
  const [token, setToken] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [refresh, setRefresh] = useState()


  useEffect(() => {
    const storedToken = localStorage.getItem("token")
    if (storedToken) {
      if (isTokenExpired(storedToken)) {
        logout()
      } else {
        setToken(storedToken)
      }
    }
  }, [])

  function logout() {
    localStorage.removeItem("token")
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, setToken, logout, success, setSuccess, error, setError, refresh, setRefresh }}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/auth/login' element={<Login />} />
          <Route path='/auth/signup' element={<Signup />} />
          <Route path='/auth/confirm' element={<ConfirmEmail />} />
          <Route path='/auth/reset' element={<Reset />} />
          <Route path='/posts/create' element={
            <ProtectedRoute>
              <Posts />
            </ProtectedRoute>
          }
          />
          <Route path='/posts/:id/edit' element={<EditPost />} />
          <Route path='/users' element={<Users />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}

function isTokenExpired(token) {
  try {
    const decoded = jwtDecode(token);
    if (!decoded.exp) return false; // no expiry claim, assume valid
    return decoded.exp * 1000 < Date.now();
  } catch (e) {
    return true; // invalid token
  }
}

export default App
