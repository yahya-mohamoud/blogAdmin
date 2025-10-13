import { useState } from "react"
import { useNavigate, NavLink } from "react-router-dom"
function ConfirmEmail() {
    const [email, setEmail] = useState("")
    const [info, setInfo] = useState("")

    const navigate = useNavigate()
    const handleSubmit = async (e) =>{
        e.preventDefault();
        const res = await fetch("http://localhost:3030/api/auth/confirm", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({email})
        },
        )

        const data = await res.json()
        if(data.result === 1) {
            navigate("/auth/reset")
        } else {
            console.log("user not found, please try again")
        }
        console.log(data)
        setInfo(data)
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="email">Insert your email</label>
            <input type="email"
                   name="email" 
                   id="email" 
                   onChange={(e) => {setEmail(e.target.value)}}
                   required/>
            <button type="submit">Submit</button>
            <NavLink to="/auth/login">or Login </NavLink>
        </form>
    </div>
  )
}

export default ConfirmEmail