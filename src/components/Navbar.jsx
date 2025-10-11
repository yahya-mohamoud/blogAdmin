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
    if (token) {
        const decode = jwtDecode(token)
        user = decode.username
        email = decode.email
    }

    const handleLogout = () =>{
        logout()
        Navigate("/auth/login")
    } 
    return (
        <div className="navbar">
            <NavLink to="/"><h2>Dashboard</h2></NavLink>
            <div className="lists">
                <NavLink to="/" >
                    {({ isActive }) => (
                        <span className={isActive ? "active home" : ""}>Home</span>
                    )}
                </NavLink>
                {token ? (
                    
                        <div className="avatar">
                             <NavLink to="/posts/create" >
                            {({ isActive }) => (
                                <span className={isActive ? "active" : ""}>Create</span>
                            )}</NavLink>
                            <div className="face">
                                <img src={image} alt="" />
                                <h3>@{user}</h3>
                            </div>
                            <div className="hidden">
                                <h6>{email}</h6>
                                <button type='submit' className='logout' onClick={handleLogout}>Logout</button>
                            </div>
                        </div>
                ) : (
                    <>
                        <NavLink to="/auth/signup" >
                            {({ isActive }) => (
                                <span className={isActive ? "active" : ""}>Signup</span>
                            )}</NavLink>
                        <NavLink to="/auth/login" >
                            {({ isActive }) => (
                                <span className={isActive ? "active" : ""}>Login</span>
                            )}</NavLink>
                    </>)}

            </div>
        </div>
    )
}

export default Navbar