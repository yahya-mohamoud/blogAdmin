import { Navigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { useContext } from "react"

function ProtectedRoute({ children }) {
  const { accessToken, loading } = useContext(AuthContext)

  if (loading) {
    return <h1>Loading....</h1>
  }
  if (!accessToken) {
    return <Navigate to="/auth/login" replace />
  }
  return children
}

export default ProtectedRoute