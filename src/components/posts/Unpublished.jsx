import  { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../App'
import "../../styles/published.css"
import btnHandlers from '../../../btnHandlers'
import { NavLink } from 'react-router-dom'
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
    <div className='publishedPost-wrapper'>
        <div className="published-posts">
            {posts.map((post) => {
                return (
                    <div className="post" key={post.id}>
                        <img src={post.imageUrl} alt="post image" />
                        <h2>{post.title}</h2>
                        <p> by {post.author.username}</p>
                        <div className="actions">
                            <button className="action publish" onClick={() => {btnHandlers.TogglePublish(post.id, token, "publish", setError, setRefresh, setSuccess)}}>Publish</button>
                            <button className="action edit"><NavLink to={`/posts/${post.id}/edit`}>Edit</NavLink></button>
                            <button className="action dlt" onClick={() => btnHandlers.deletePost(post.id, setError, setSuccess, setRefresh)}>Delete</button>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default Unpublished