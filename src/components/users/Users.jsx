import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../App"
import "../../styles/users.css"
function Users() {
  const [users, setUsers] = useState([])
  const { setError, token, refresh, setRefresh } = useContext(AuthContext);

  useEffect(() => {
    try {

    } catch (error) {
      setError()
    }
    const fetchUsers = async () => {
      const res = await fetch("http://localhost:3030/api/users/allusers", {
        method: "GET",
      })

      const data = await res.json()
      setUsers(data)
    }
    fetchUsers()

  }, [])

  const handleDelete = async (id) => {
    console.log(id)
    try {
      const res = await fetch(`http://localhost:3030/api/users/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type":"application/json",
        },
      })

      const data = await res.json()
      if(!res.ok) {
        setError(data.message)
      } 
      console.log("delete was successfull")
      setRefresh((prev) => prev + 1)
    } catch (error) {
      setError(error)
    }
  }

  return (
    <div>
      {users.map((user) => {
        return <div className="userCard" key={user.id}>
          <h3>@{user.username}</h3>
          <p><em>{user.email}</em></p>
          <div className="user-btns">
          <button className="userbtn update">Update</button>
          <button className="userbtn delete" onClick={() => {handleDelete(user.id)}}>Delete</button>
          <button className="userbtn block">Block</button>
          </div>
          <br />
      </div>
      })}
    </div>
  )
}

export default Users