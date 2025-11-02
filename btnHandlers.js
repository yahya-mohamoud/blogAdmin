const handleSuccessBtn = (e, setSuccess) => {
        e.preventDefault()
        setSuccess("")
}

    
const handleCloseBtn = (e, setError) => {
        e.preventDefault()
        setError("")
}

const deletePost = async (id, setError, setRefresh, token) => {{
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
}}
const editPost = (postID) => {{

}}
const TogglePublish = async (id, token, toggle, setError, setRefresh) => {{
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
            setRefresh((prev) => prev + 1)
        } catch (error) {
            console.log(error)
            setError(error)
        }
}}

export default { handleSuccessBtn, handleCloseBtn, TogglePublish, deletePost, editPost}