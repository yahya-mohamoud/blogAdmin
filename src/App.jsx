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
export const AuthContext = createContext()
function App() {
  const [token, setToken] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")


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
    <AuthContext.Provider value={{ token, setToken, logout, success, setSuccess, error, setError }}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/auth/login' element={<Login />} />
          <Route path='/auth/signup' element={<Signup />} />
          <Route path='/posts/create' element={
            <ProtectedRoute>
              <Posts />
            </ProtectedRoute>
          }
          />
          <Route path='/posts/:id/edit' element={<EditPost />} />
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
