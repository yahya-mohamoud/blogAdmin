import { createContext, useEffect, useState } from 'react'
// import './App.css'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Login from './components/auth/Login'
import Posts from './components/posts/CreatePost.jsx'
import Navbar from './components/Navbar'
import Signup from './components/auth/Signup'
import Home from "./components/Home.jsx"
import { jwtDecode } from 'jwt-decode'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import EditPost from './components/posts/EditPost.jsx'
import Users from './components/users/Users.jsx'
import Error from './components/Error.jsx'
import Sidebar from './components/Sidebar.jsx'
import Layout from './components/Layout.jsx'
import Published from './components/posts/Published.jsx'
import Unpublished from './components/posts/Unpublished.jsx'
import Category from './components/categories/Category.jsx'
import SingleCategory from './components/categories/SingleCategory.jsx'
export const AuthContext = createContext()
function App() {
  const [token, setToken] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [refresh, setRefresh] = useState(0)
const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem("token")
    if (storedToken) {
      if (isTokenExpired(storedToken)) {
        logout()
      } else {
        setToken(storedToken)
      }
    }
    setLoading(false)
  }, [])

  function logout() {
    localStorage.removeItem("token")
    setToken("")
  }

  return (
    <AuthContext.Provider value={{ token, setToken, logout, success, setSuccess, error, setError, refresh, setRefresh }}>
      <BrowserRouter>
      {loading ? (
        <div className="loading">Loading.....</div>
      ): (
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }/>

          <Route path='/posts/create' element={
            <ProtectedRoute>
              <Posts />
            </ProtectedRoute>
          }
          />
          <Route path='/posts/:id/edit' element={
            <ProtectedRoute>
              <EditPost />
            </ProtectedRoute>
            } />
          <Route path='/users' element={
             <ProtectedRoute>
              <Users />
            </ProtectedRoute>
            } />
          <Route path="/published" element={
            <ProtectedRoute>
              <Published />
            </ProtectedRoute>
            
            } />
          <Route path="/unpublished" element={
            <ProtectedRoute>
              <Unpublished />
            </ProtectedRoute>
            
            } />
          <Route path="/categories" element={
            <ProtectedRoute>
              <Category />
            </ProtectedRoute>
            
            } />
          <Route path="/categories/:id" element={
            <ProtectedRoute>
              <SingleCategory />
            </ProtectedRoute>
            
            } />
          </Route>

          <Route path='*' element={<Error />} />
          <Route path='/auth/login' element={<Login />} />
          <Route path='/auth/signup' element={<Signup />} />
        </Routes>
        )}
      </BrowserRouter>
    </AuthContext.Provider>
  )
}

function isTokenExpired(token) {
  try {
    const decoded = jwtDecode(token);
    if (!decoded.exp) return false; 
    return decoded.exp * 1000 < Date.now();
  } catch (e) {
    return true; 
  }
}

export default App
