import { useContext, useState } from "react"
import { AuthContext } from "../../App"
import "../../styles/posts.css"
import { Editor } from "@tinymce/tinymce-react"


const apiKey = import.meta.env.VITE_TINYMCE_API_KEY
function Posts() {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const [published, setPublilshed] = useState(false)
    const { token, setToken,success, setSuccess } = useContext(AuthContext)
    const [error, setError] = useState("")

    const handleCheckbox = (e) => {
        const status =  e.target.checked;
        console.log(status)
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
        console.log(data)
        if (!res.ok) {
            setError(data.message)
            console.log(data.message)
        }
        setSuccess("Post Created successfully")
        setContent("")
        setImageUrl("")
        setTitle("")
    }

     const handleCloseBtn = (e) => {
        e.preventDefault()
        setError("")
    }
    const handleSuccessBtn = (e) => {
        e.preventDefault()
        setSuccess("")
    }
    return (
        <div className="posts-wrapper">
             {error &&
                <div className="error">
                    <h4>{error}</h4>
                    <button onClick={handleCloseBtn}>X</button>
                </div>}
            {success &&
                <div className="success">
                    <h4>{success}</h4>
                    <button onClick={handleSuccessBtn}>X</button>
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
                    init={{
                        height: 300,
                        menubar: false,
                       plugins: "advlist autolink lists link image charmap preview anchor searchreplace visualblocks code fullscreen insertdatetime media table help wordcount",
                        toolbar:
                            `undo redo | 
                            formatselect | 
                            bold italic underline strikethrough | 
                            blockquote code | 
                            alignleft aligncenter alignright | 
                            bullist numlist | 
                            link image`,
                    }}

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