import { useState, useEffect, useContext } from "react"
import "../../styles/login.css"
import { jwtDecode } from 'jwt-decode'
import { useNavigate, NavLink } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import btnHandlers from "../../../btnHandlers"
function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const { accessToken, setAccessToken, setError, error, setSuccess, success } = useContext(AuthContext)
    const navigate = useNavigate();

    useEffect(() => {
        let user;
        if (accessToken) {
            const decoded = jwtDecode(accessToken)
            user = decoded.user.toUpperCase()
            navigate('/')
        }
    }, [accessToken, navigate])
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("")
        setSuccess("")
        try {
            const res = await fetch("http://localhost:3030/api/auth/adminlogin", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ username, password })

            })


            const data = await res.json()
            if (!res.ok) {
                setError(data.message)
                return;
            }
            // localStorage.setItem("token", data.token)
            setAccessToken(data.accessToken)
            setSuccess(data.message)
            navigate('/')
        } catch (error) {
            console.error("Error Loading in: ", error.message)
        }
    }
    return (
        <>
            {error &&
                <div className="error">
                    <h4>{error}</h4>
                    <button onClick={(e) => { btnHandlers.handleCloseBtn(e, setError) }}>X</button>
                </div>}
            {success &&
                <div className="success">
                    <h4>{success}</h4>
                    <button onClick={(e) => { btnHandlers.handleSuccessBtn(e, setSuccess) }}>X</button>
                </div>}

            <div className="loginForm">
                <h2 className="loginH2">Login </h2>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Username: </label>
                    <input
                        type="text"
                        value={username}
                        id="email"
                        placeholder="Username"
                        onChange={(e) => setUsername(e.target.value)}
                        required

                    />
                    <label htmlFor="password">Password: </label>
                    <input
                        type="password"
                        value={password}
                        placeholder="Password"
                        id="password"
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={"8"}
                        required
                    />
                    <button type="submit" className="btn">Login</button>

                </form>
                <p className="para">Don't have an account <span><NavLink to="/auth/signup">Register here</NavLink></span></p>
                {/* <p className="forget"><NavLink className="forget" to="/auth/confirm">Forget Password</NavLink></p> */}
            </div>
        </>

    )
}

export default Login