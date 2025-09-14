import { Navigate } from "react-router-dom"
import  {AuthContext} from "../../App"
import { useContext } from "react"
import { useNavigate } from "react-router-dom"
function ProtectedRoute({children}) {
    const {token} = useContext(AuthContext)
    const navigate = useNavigate()
    if(!token) {
        return <Navigate to="/auth/login" replace/>
    }
  return children
}

export default ProtectedRoute