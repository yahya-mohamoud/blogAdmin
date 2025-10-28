import { useContext, useEffect, useState } from 'react'
import { AuthContext } from "../App"
import { jwtDecode } from 'jwt-decode'
import "../styles/login.css"
import image from "../assets/image.png"
import { NavLink } from 'react-router-dom'
import "../styles/home.css"
function Home() {
    const [publishedPosts, setPublishedPost] = useState([])
    const [unpublishedPosts, setUnPublishedPost] = useState([])
    const { token, success, setSuccess } = useContext(AuthContext)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)


    let user;
    if (token) {
        const decoded = jwtDecode(token)
        user = decoded.username.toUpperCase()
    }
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("http://localhost:3030/api/posts/published", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                })

                const data = await res.json()
                if (!res.ok) {
                    setError(data.message)
                    return
                }

                setPublishedPost(data)

            } catch (err) {
                setError(err.message)
                console.log(err)
                return

            }
        }
        if (token) {
            fetchPosts()
        }
    }, [token, refresh])

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("http://localhost:3030/api/posts/drafts", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                })

                const data = await res.json()
                if (!res.ok) {
                    setError(data.message)
                    return
                }

                setUnPublishedPost(data)

            } catch (err) {
                setError(err.message)
            }
        }
        if (token) {
            fetchPosts()
        }
    }, [token, refresh])
    const handleCloseBtn = (e) => {
        e.preventDefault()
        setError("")
    }
    const handleSuccessBtn = (e) => {
        e.preventDefault()
        setSuccess("")
    }

    const handleUnpublish = async (id) => {
        try {
            const res = await fetch("http://localhost:3030/api/posts/unpublish", {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id })
            })
            if (!res.ok) {
                setError("this is not working")
                console.log("this is not working")
                return
            }
            const data = await res.json()
            setRefresh((prev) => prev + 1)
        } catch (error) {
            console.log(error)
            setError(error)
        }
    }
    const togglePublish = async (id) => {
        try {
            const res = await fetch("http://localhost:3030/api/posts/publish", {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id })
            })

            const data = await res.json()
            if (!res.ok) {
                setError(data.message)
                return
            }

            setRefresh((prev) => prev + 1)
        } catch (error) {
            console.log(error)
            setError(error)
        }
    }

    const handleDeletePost = async (id) => {
        console.log(id)
        try {
            const res = await fetch(`http://localhost:3030/api/posts/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            })

            if (!res.ok) {
                setError("something went wrong!!")
                return
            }
            const data = await res.json()
            setRefresh((prev) => prev + 1)
        } catch (error) {
            setError(error)
            console.log(error)
        }
    }
    return (
        <section className='home-section'>
            {error &&
                <div className={"error"}>
                    <h4>{error}</h4>
                    <button onClick={handleCloseBtn}>X</button>
                </div>}
            {success &&
                <div className={"success"}>
                    <h4>{success}</h4>
                    <button onClick={handleSuccessBtn}>X</button>
                </div>}
            <div className="header">
                {token ? (
                    <div className="great">
                        <h1>welcome again {user}</h1>
                    </div>
                ) : (
                    <div className="great">
                        <h1>welcome  new user</h1>
                    </div>
                )}
            </div>
            {token &&
                <>
                    <div className='published'>
                        <h1 className='head'>published posts</h1>
                        <div className="posts-wrapper">

                            {publishedPosts.map(post => {
                                return <div className="post-card" key={post.id}>
                                    <div className="posts" key={post.id}>
                                        <div className="image">
                                            <img src={post.imageUrl} alt="" />
                                        </div>
                                        <div className="titles">
                                        <h1>{post.title}</h1>
                                        {/* <NavLink to={`/posts/${post.id}`}>See more</NavLink> */}
                                        <div className="btns">
                                            <button className='home-btns unpublish' onClick={() => { handleUnpublish(post.id) }}>Un-publish</button>
                                            <button className='home-btns  edit' ><NavLink to={`/posts/${post.id}/edit`}>Edit</NavLink></button>
                                            <button className='home-btns dltBtn' onClick={() => handleDeletePost(post.id)}>delete</button>
                                        </div>
                                        </div>
                                    </div>
                                </div>
                            })}
                        </div>
                    </div>

                    <div className="unpublished ">
                        <h1 className='head'>unpublished posts</h1>
                        <div className="posts-wrapper">

                            {unpublishedPosts.map(post => {
                                return <div className="post-card" key={post.id}>
                                    <div className="posts">
                                        <img src={post.imageUrl} alt="" width={"400px"} height={"300px"} />

                                        <h1>{post.title}</h1>
                                        <NavLink to={`/posts/${post.id}`}>See more</NavLink>
                                        <div className="btns">
                                            <button onClick={() => { togglePublish(post.id) }}>publish</button>
                                            <button className='edit'><NavLink to={`/posts/${post.id}/edit`}>Edit</NavLink></button>
                                            <button onClick={() => handleDeletePost(post.id)}>delete</button>

                                        </div>
                                    </div>
                                </div>
                            })}
                        </div>
                    </div>

                </>

            }
        </section>
    )
}

export default Home