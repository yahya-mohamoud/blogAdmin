import React, { useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { AuthContext } from '../context/AuthContext'

function UserPosts() {
    const [posts, setPosts] = useState([])
    const { token } = useContext(AuthContext)
    const location = useLocation()
    const { state } = location
    const { user } = state
    const { id } = user;
    console.log(id)
    useEffect(() => {
        const fetchPosts = async () => {
            const res = await fetch(`http://localhost:3030/api/users/${id}/posts`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const data = await res.json()
            console.log(data)
            setPosts(data)
        }

        fetchPosts()
    }, [])

    if (posts.length === 0) {
        return <p className='userPosts'>this user does not have any posts yet.</p>
    }
    return (
        <div className='singleUserPosts'>
            {posts.length > 0 && posts.map(p => {
                return (
                    <div className="userPosts" key={p.id}>
                        <h2>{p.post.author.username}</h2>
                        <p>{p.post.title}</p>
                        <p>{p.post.comments.length}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default UserPosts