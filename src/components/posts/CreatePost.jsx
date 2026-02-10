import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import "../../styles/createPost.css"
import { Editor } from "@tinymce/tinymce-react"
import btnHandlers from "../../../btnHandlers"
import { editorConfig } from "../../../editorConfig"
import { supabase } from "../../supabase-client"


const apiKey = import.meta.env.VITE_TINYMCE_API_KEY
function CreatePost() {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    // const [imageUrl, setImageUrl] = useState("")
    const [published, setPublilshed] = useState(false)
    const [selectedCategory, setSelected] = useState("")
    const { accessToken, setAccessToken, success, setSuccess } = useContext(AuthContext)
    const [error, setError] = useState("")
    const [file, setFile] = useState(null)
    const [preview, setPreview] = useState(null)
    const [uploading, setUploading] = useState(false)

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile)); // Show user what they picked
    };


    const handleCheckbox = (e) => {
        const status = e.target.checked;
        setPublilshed(status)
    }

    const handleChange = (e) => {
        e.preventDefault()
        setSelected(e.target.value)
        console.log(selectedCategory)
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("")
        setSuccess("")
        let imageUrl;
        try {

            if (file) {
                const fileExt = file.name.split('.').pop();
                const filename = `${Date.now()}.${fileExt}`

                const { data, error } = await supabase.storage
                    .from('Blog')
                    .upload(filename, file)

                console.log(error)

                const { data: urlData } = supabase.storage
                    .from('Blog')
                    .getPublicUrl(filename)

                imageUrl = urlData.publicUrl

            }


            console.log(selectedCategory)
            const res = await fetch("http://localhost:3030/api/posts", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title, content, imageUrl, published, categoryName: selectedCategory })
            })

            const data = await res.json()
            if (!res.ok) {
                setError(data.message)
                console.log(data.message)
            }
            setSuccess("Post Created successfully")
            setContent("")
            imageUrl = ""
            setTitle("")
        } catch (error) {
            console.log(error)

        } finally {
            setUploading(false)
        }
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
                {/* <input
                    id="image"
                    type="text"
                    name="imageUrl"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Post image Url"
                    required
                /> */}
                <input type="file" accept="image/*" onChange={handleFileChange} />
                {preview && <img src={preview} alt="Preview" style={{ width: '200px' }} />}
                <div className="checkbox">
                    <label htmlFor="checkbox">Publish the Post:</label>
                    <input
                        type="checkbox"
                        name="published"
                        value={published}
                        onChange={handleCheckbox}
                    />
                </div>
                <select name="selectedCategory" id="category" onChange={handleChange}>
                    <option value="" hidden>Choose a Category</option>
                    <option value="Backend">Backend</option>
                    <option value="Frontend">Frontend</option>
                    <option value="API">Api</option>
                    <option value="Interviews">Interviews</option>
                    <option value="React">React</option>
                    <option value="Business">Business</option>
                    <option value="Learning">Learning</option>
                    <option value="Teaching">Teaching</option>
                    <option value="Others">Others</option>

                </select>
                <button type="submit" className="createBtn">Create Post</button>
            </form>
        </div>
    )
}

export default CreatePost