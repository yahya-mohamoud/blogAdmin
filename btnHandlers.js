import { supabase } from "./src/supabase-client"

const handleSuccessBtn = (e, setSuccess) => {
    e.preventDefault()
    setSuccess("")
}


const handleCloseBtn = (e, setError) => {
    e.preventDefault()
    setError("")
}

const deletePost = async (id, setError, setRefresh, token, imageUrl) => {
    {
        try {
            if (imageUrl) {
                const urlParts = imageUrl.split('/');
                const filename = urlParts[urlParts.length - 1]
                const folderPath = 'Blog'
                console.log(`${folderPath}/${filename}`)
                const { error: storageError } = await supabase.storage
                    .from('Blog')
                    .remove([filename])

                if (storageError) {
                    console.error('Supabase storage delete error:', storageError);
                    setError("Failed to delete image from storage");
                    return;
                }
            }

            const res = await fetch(`http://localhost:3030/api/posts/${id}`, {
                method: "DELETE",
                credentials: "include",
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
        } catch (error) {
            setError(error)
            console.log(error)
        }
    }
}
const editPost = (postID) => {
    {

    }
}
const TogglePublish = async (id, token, toggle, setError) => {
    {
        try {
            const res = await fetch(`http://localhost:3030/api/posts/${toggle}`, {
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
        } catch (error) {
            console.log(error)
            setError(error)
        }
    }
}

export default { handleSuccessBtn, handleCloseBtn, TogglePublish, deletePost, editPost }