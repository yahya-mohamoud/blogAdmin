import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../App"
import {  useNavigate, useParams } from "react-router-dom"
import { Editor } from "@tinymce/tinymce-react"
import "../../styles/createPost.css"
import { editorConfig } from "../../../editorConfig"
import btnHandlers from "../../../btnHandlers"
const apiKey = import.meta.env.VITE_TINYMCE_API_KEY

function EditPost() {
    const { error, setError, token, refresh, setRefresh, success, setSuccess } = useContext(AuthContext)
    const [content, setContent] = useState("")
    const [title, setTitle] = useState("")
    const [imageUrl, setImageURL] = useState("")
    const [published, setPublilshed] = useState(false)
    const [selectedCategory, setSelected] = useState("")

    const { id } = useParams()
    const navigate = useNavigate()

     const handleChange = (e) => {
        e.preventDefault()
        setSelected(e.target.value)
        console.log(selectedCategory)
    }
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await fetch(`http://localhost:3030/api/posts/${id}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-type": "application/json",
                    },
                    
                })

                const data = await res.json()
                if (!res.ok) {
                    console.log(data.message)
                    setError(data.message)
                }

                setTitle(data.title)
                setContent(data.content)
                setImageURL(data.imageUrl)
            } catch (error) {
                console.log(error)
                setError(error)
            }
        }
        fetchPost()
    }, [token, id])

    const handleEditPost = async (e) => {
        e.preventDefault()
        try {
            const res = await fetch(`http://localhost:3030/api/posts/${id}`, {
                method: "PATCH", 
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({content, title, published, imageUrl})
            })

            const data = await res.json()
            if(!res.ok) {
                setError(data.message)
                console.log(data.message)
            }
            setSuccess("your post edit was successful")
            navigate("/")
        } catch (error) {
            console.log(error)
            setError(error)
        }
    }

    const handleCheckbox = (e) => {
        const status = e.target.checked;
        setPublilshed(status)
    }
    const handleCancelBtn = () => {
        navigate("/")
    }
    
    return (
        <div className="wrapper">
            {error &&
                <div className="error">
                    <h4>{error}</h4>
                    <button onClick={(e) => {btnHandlers.handleCloseBtn(e, setError)}}>X</button>
                </div>}
            {success &&
                <div className="success">
                    <h4>{success}</h4>
                    <button onClick={(e) => {btnHandlers.handleSuccessBtn(e, setSuccess)}}>X</button>
                </div>}
            <form onSubmit={handleEditPost}>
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
                    onChange={(e) => setImageURL(e.target.value)}
                    placeholder="Post image Url"
                    required
                />

                 <select name="selectedCategory" id="category" onChange={handleChange}>
                    <option value=""  hidden>Choose a Category</option>
                    <option value="Backend">Backend</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Api">Api</option>
                    <option value="Interviews">Interviews</option>
                    <option value="React">React</option>
                    <option value="Business">Business</option>
                    <option value="Learning">Learning</option>
                    <option value="Teaching">Teaching</option>
                    <option value="Business">Business</option>
                    <option value="Others">Others</option>

                </select>
                <div className="checkbox">
                    <label htmlFor="checkbox">Publish the Post:</label>
                    <input
                        type="checkbox"
                        name="published"
                        checked={published}
                        onChange={handleCheckbox}
                    />
                </div>
                <button type="submit" className="createBtn">Update Post</button>
                <button type="button" className="cancelBtn createBtn" onClick={handleCancelBtn}>Cancel</button>
            </form>
        </div>
    )
}

export default EditPost