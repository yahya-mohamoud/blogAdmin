import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
function Reset() {
  const navigate = useNavigate();
  const [info, setInfo] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [username, setUsername] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
      const res = await fetch("http://localhost:3030/api/auth/reset", {
        method: "POST",
        headers: {
          "Content-type":"application/json",
        },
        body: JSON.stringify({password, confirm, username})
      })
      const data = await res.json()
      setInfo(data)
      navigate('/auth/login')
  }
  console.log(info)
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="usr">username</label>
        <input type="text" 
               name="username"
               id="usr"
               onChange={(e) => setUsername(e.target.value)}
                />
        <label htmlFor="pwd">Enter New Password</label>
        <input type="password"
               name="password" 
               id="pwd" 
               onChange={(e)=> setPassword(e.target.value)}
               />
        <label htmlFor="confirm">Confirm New Password</label>
        <input 
              type="password" 
              name="confirm" 
              id="confirm" 
              onChange={(e)=> setConfirm(e.target.value)}
              />
        <button type='submit'>Submit</button>
        <NavLink to={"/auth/confirm"}>Change email</NavLink>
      </form>
    </div>
  )
}

export default Reset  