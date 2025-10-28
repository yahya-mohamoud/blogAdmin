const handleSuccessBtn = (e, setSuccess) => {
        e.preventDefault()
        setSuccess("")
}

    
const handleCloseBtn = (e, setError) => {
        e.preventDefault()
        setError("")
}

export default { handleSuccessBtn, handleCloseBtn}