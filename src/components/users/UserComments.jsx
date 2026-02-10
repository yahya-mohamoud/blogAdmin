import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useLocation } from 'react-router-dom'

function UserComments() {
    const { token } = useContext(AuthContext)
    const [users, setusers] = useState([])
    const location = useLocation()
    const { state } = location
    const { user } = state
    const { id } = user

    useEffect(() => {
        const fetchComments = async () => {
            const res = await fetch(`http://localhost:3030/api/users/${id}/comments`, {
                method: "GET",
                credentials: "include",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const data = await res.json()
            console.log(data)
            setusers(data)
        }

        fetchComments()

    }, [])

    return (
        <div className='singleUsersPost'>
            <div className="userPosts">
                <p>{user.username}</p>
                {user.Comment.length > 0 ? (

                    user.Comment.map((c) => {
                        return (
                            <>
                                <p>{c.content}</p>
                                <p>under this Post:  {c.title}</p>
                            </>
                        )
                    })
                ) : (
                    <p>{user.username} does not have any comment</p>
                )}
            </div>
        </div>
    )
}

export default UserComments