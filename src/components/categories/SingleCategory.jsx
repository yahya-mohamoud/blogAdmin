import React, { useContext, useState, useEffect } from 'react'
import { useLocation, NavLink } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import Published from '../posts/Published';
import Posts from '../posts/Posts';

function SingleCategory() {
    const [category, setCategory] = useState([]);
    const { accessToken, setError, setSuccess, } = useContext(AuthContext)
    const location = useLocation()

    const { state } = location
    const { id } = state.cat
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`http://localhost:3030/api/posts/categories/${id}`, {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json"
                    }
                })

                const data = await res.json()
                setCategory(data)
            } catch (error) {
                console.log(error)
            }
        }

        fetchData()
    }, [])

    if (category.length === 0) {
        return <div className='no-posts'>
            <h3>OOPS!!!</h3>
            <p>There is no posts under this Category</p>
            <NavLink to="/categories">Go back to categories</NavLink>
        </div>
    }

    return (
        <div className='publishedPost-wrapper'>
            {category.map((cat) => {
                return (
                    <div key={cat.id}>
                        <h2>{cat.categories.categoryName}</h2>
                        <div className="published-posts" >
                            <div className="post" >
                                <img src={cat.post.imageUrl} alt="post image" />
                                <h2>{cat.post.title} </h2>
                                {/* <p> by {cat.post.author.username}</p> */}
                                <div className="actions">
                                    <button className="action publish" onClick={() => { btnHandlers.TogglePublish(cat.post.id, accessToken, toggle, setError, setSuccess) }}>Publish</button>
                                    <button className="action edit"><NavLink to={`/posts/${cat.post.id}/edit`}>Edit</NavLink></button>
                                    <button className="action dlt" onClick={() => btnHandlers.deletePost(cat.post.id, setError, setSuccess, token)}>Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>

    )
}

export default SingleCategory