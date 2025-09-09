import { useContext, useState } from "react"
import { AuthContext } from "../../App"

function Posts() {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const { token, setToken } = useContext(AuthContext)
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:3030/api/posts", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({title, content, imageUrl})
        })

        const data = await res.json()
        if (!res.ok) {
            setError(data.message)
            console.log(data.message)
        }
    }
    return (
        <div className="posts-wrapper">
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Post Title</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Post title"
                />
                <label htmlFor="content">Post content</label>
                <input
                    id="content"
                    type="text"
                    name="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Post content"
                />
                <label htmlFor="image">Post image</label>
                <input
                    id="image"
                    type="text"
                    name="imageUrl"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Post image Url"
                />
                <button type="submit">Create Post</button>
            </form>
        </div>
    )
}

export default Posts