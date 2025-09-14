import { useState, useEffect, useContext } from "react"
import "../../styles/login.css"
import { useNavigate } from "react-router"
import { AuthContext } from "../../App"
import { NavLink } from "react-router"

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
   
    const { token, setToken, setError, error, setSuccess, success } = useContext(AuthContext)
    const navigate = useNavigate();

    const handleCloseBtn = (e) => {
        e.preventDefault()
        setError("")
    }
    const handleSuccessBtn = (e) => {
        e.preventDefault()
        setSuccess("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("")
        setSuccess("")
        try {
            const res = await fetch("http://localhost:3030/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ email, password })

            })


            const data = await res.json()
            if (!res.ok) {
                setError(data.message)
                return;
            }
            localStorage.setItem("token", data.token)
            setToken(data.token)
            setSuccess(data.message)
            navigate('/')
        } catch (error) {
            console.error("Error Loading in: ", error.message)
        }
    }

    return (
        <>
            {error &&
                <div className={"error"}>
                    <h4>{error}</h4>
                    <button onClick={handleCloseBtn}>X</button>
                </div>}
            {success &&
                <div className={"success"}>
                    <h4>{success}</h4>
                    <button onClick={handleSuccessBtn}>X</button>
                </div>}

            <div className="loginForm">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email: </label>
                    <input
                        type="email"
                        value={email}
                        id="email"
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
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
            </div>
        </>

    )
}

export default Login