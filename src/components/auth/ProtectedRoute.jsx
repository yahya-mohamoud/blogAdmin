import { Navigate } from "react-router-dom"
import  {AuthContext} from "../../App"
import { useContext } from "react"

function ProtectedRoute({children}) {
    const {token} = useContext(AuthContext)
    if(!token) {
        return <Navigate to="/auth/login" replace/>
    }
  return children
}

export default ProtectedRoute