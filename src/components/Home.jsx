import { useContext, useEffect, useState } from 'react'
import { AuthContext } from "./context/AuthContext"
import { jwtDecode } from 'jwt-decode'
import "../styles/login.css"
import image from "../assets/image.png"
import { NavLink } from 'react-router-dom'
import "../styles/home.css"
import Published from './posts/Published'
function Home() {
    const [publishedPosts, setPublishedPost] = useState([])
    const [unpublishedPosts, setUnPublishedPost] = useState([])
    const { accessToken, success, setSuccess } = useContext(AuthContext)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)


    let user;
    // if (accessToken) {
    //     const decoded = jwtDecode(accessToken)
    //     user = decoded.user.toUpperCase()
    // }

    const handleCloseBtn = (e) => {
        e.preventDefault()
        setError("")
    }
    const handleSuccessBtn = (e) => {
        e.preventDefault()
        setSuccess("")
    }

    return (
        <div className='home-page'>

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

                <div className="great">
                    <h1>welcome again {user}</h1>
                </div>
                <Published />
            </section>
        </div>
    )
}

export default Home