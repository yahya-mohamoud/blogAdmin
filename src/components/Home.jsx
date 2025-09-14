import { useContext, useEffect, useState } from 'react'
import { AuthContext } from "../App"
import { jwtDecode } from 'jwt-decode'
import "../styles/login.css"
function Home() {
    const [posts, setPosts] = useState([])
    const { token, success, setSuccess } = useContext(AuthContext)
    const [error, setError] = useState("")
    let user;
     if (token) {
        const decoded = jwtDecode(token)
        user = decoded.username
    }
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("http://localhost:3030/api/posts", {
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

                setPosts(data)
                
            } catch (err) {
                setError(err.message)
                // console.log(err)
            }
        }
        fetchPosts()
    }, [token])

     const handleCloseBtn = (e) => {
        e.preventDefault()
        setError("")
    }
    const handleSuccessBtn = (e) => {
        e.preventDefault()
        setSuccess("")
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
                        <h1>welcome again @{user}</h1>
                    </div>
                ): (
                    <div className="great">
                        <h1>welcome  new user</h1>
                    </div>
                )}
            </div>
            <div className='posts-wrapper'>
                {posts.map(post => {
                    return <div className="post-card" key={post.id}>

                    </div>
                })}
            </div>
        </section>
    )
}

export default Home