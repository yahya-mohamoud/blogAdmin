import { useContext, useState } from "react"
import { AuthContext } from "../../App"
import "../../styles/posts.css"
import { Editor } from "@tinymce/tinymce-react"
import btnHandlers from "../../../btnHandlers"
import { editorConfig } from "../../../editorConfig"


const apiKey = import.meta.env.VITE_TINYMCE_API_KEY
function Posts() {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const [published, setPublilshed] = useState(false)
    const { token, setToken, success, setSuccess } = useContext(AuthContext)
    const [error, setError] = useState("")

    const handleCheckbox = (e) => {
        const status = e.target.checked;
        setPublilshed(status)
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("")
        setSuccess("")
        const res = await fetch("http://localhost:3030/api/posts", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content, imageUrl, published })
        })

        const data = await res.json()
        if (!res.ok) {
            setError(data.message)
            console.log(data.message)
        }
        setSuccess("Post Created successfully")
        setContent("")
        setImageUrl("")
        setTitle("")
    }

    return (
        <div className="wrapper">
            {error &&
                <div className="error">
                    <h4>{error}</h4>
                    <button onClick={(e) => { btnHandlers.handleCloseBtn(e, setError) }}>X</button>
                </div>}
            {success &&
                <div className="success">
                    <h4>{success}</h4>
                    <button onClick={(e) => { btnHandlers.handleSuccessBtn(e, setSuccess) }}>X</button>
                </div>}
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Post Title</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Post title"
                    required
                />
                <label htmlFor="content">Post content</label>
                <Editor
                    apiKey={apiKey}
                    value={content}
                    id="content"
                    init={editorConfig}
                    onEditorChange={(newContent) => setContent(newContent)}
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
                    required
                />
                <div className="checkbox">
                    <label htmlFor="checkbox">Publish the Post:</label>
                    <input
                        type="checkbox"
                        name="published"
                        value={published}
                        onChange={handleCheckbox}
                    />
                </div>
                <button type="submit" className="createBtn">Create Post</button>
            </form>
        </div>
    )
}

export default Posts