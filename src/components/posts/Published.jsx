import { useContext, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import "../../styles/published.css"
import btnHandlers from '../../../btnHandlers'
import Posts from './Posts'
function Published() {
    const [posts, setPosts] = useState([])
    const { accessToken, setError, error, success, setSuccess, refresh } = useContext(AuthContext)

    useEffect(() => {
        const fetchData = async () => {
            try {

                const res = await fetch('http://localhost:3030/api/posts/published', {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`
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
    }, [accessToken])

    return (
        <Posts
            posts={posts}
            token={accessToken}
            setError={setError}
            setSuccess={setSuccess}
            action={"un-Publish"}
            toggle={"unPublish"}
        />
    )
}

export default Published