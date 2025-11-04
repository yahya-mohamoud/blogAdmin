import  { useContext, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthContext } from '../../App'
import "../../styles/published.css"
import btnHandlers from '../../../btnHandlers'
import Posts from './Posts'
function Published() {
    const [posts, setPosts] = useState([])
    const {token, setError, error, success, setSuccess, refresh} = useContext(AuthContext)
    
    useEffect(()=> {
        const fetchData = async () => {
            try {
                
                const res = await fetch('http://localhost:3030/api/posts/published', {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                })

                const data = await res.json()
                setPosts(data)
            } catch (error) {
                setError("Something went wrong")
                console.log(error)
            }
        }
        fetchData()
    }, [token])

  return (
    <Posts 
        posts={posts}
        token={token}
        setError={setError}
        setSuccess={setSuccess}
        action={"un-Publish"}
        toggle={"unPublish"}
   />
  )
}

export default Published