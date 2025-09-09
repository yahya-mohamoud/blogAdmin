import { createContext, useState } from 'react'
// import './App.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './components/auth/Login'
import Posts from './components/posts/Posts'
export const AuthContext = createContext()
function App() {
  const [token, setToken] = useState("")
  // const []

  return (
  <AuthContext.Provider value={{token, setToken}}>
   <BrowserRouter>
    <Routes>
      <Route path='/auth/login' element={<Login/>}></Route>
      <Route path='/posts/create' element={<Posts />}/>
    </Routes>
   </BrowserRouter>
  </AuthContext.Provider>
  )
}

export default App
