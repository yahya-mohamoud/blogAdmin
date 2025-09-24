const handleSuccessBtn = (e) => {
        e.preventDefault()
        setSuccess("")
}

    
const handleCloseBtn = (e) => {
        e.preventDefault()
        setError("")
}

export default { handleSuccessBtn, handleCloseBtn}