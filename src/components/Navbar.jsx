import { useContext } from "react"
import "../styles/navbar.css"
import { Navigate, NavLink, useNavigate } from "react-router-dom"
import { AuthContext } from "../App"
import image from "../assets/image.png"
import { jwtDecode } from "jwt-decode"
function Navbar() {
    const { token, setToken, logout } = useContext(AuthContext)
    let user;
    let email;
    let role;
    if (token) {
        const decode = jwtDecode(token)
        user = decode.user
        email = decode.email
        role = decode.role
    }

    const handleLogout = () =>{
        logout()
        Navigate("/auth/login")
    } 
    return (
             <div className="top-bar">
                <div className="user">
                    <h3>{user}</h3>
                    <h6>{role}</h6>
                </div>
                <div className="logout">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25" />
                    </svg>
                    <button onClick={(e) => {handleLogout()}}>Logout</button>
                </div>
              </div>
    )
}

export default Navbar