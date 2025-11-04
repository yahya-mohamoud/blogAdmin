import  { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../App'
import "../../styles/published.css"
import btnHandlers from '../../../btnHandlers'
import { NavLink } from 'react-router-dom'
import Posts from './Posts'
function Unpublished() {
    const [posts, setPosts] = useState([])
    const {token, setError, error, success, setSuccess, setRefresh} = useContext(AuthContext)
    useEffect(()=> {
        const fetchData = async () => {
            try {
                
                const res = await fetch('http://localhost:3030/api/posts/drafts', {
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
    }, [])

  return (
   <Posts 
        posts={posts}
        token={token}
        setError={setError}
        setSuccess={setSuccess}
        action={"Publish"}
        toggle={"publish"}
        />
  )
}

export default Unpublished