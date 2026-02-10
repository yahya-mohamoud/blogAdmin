import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext({})

export default function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null)
    const [loading, setLoading] = useState(true)
    const [success, setSuccess] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        const refresh = async () => {
            try {

                const res = await fetch('http://localhost:3030/api/auth/refresh', {
                    method: "POST",
                    credentials: "include"
                })
                const data = await res.json()
                if (data && data.accessToken) {
                    setAccessToken(data.accessToken)
                } else {
                    setAccessToken(null)
                }
            } catch (error) {
                console.log(error)
                console.error('Session expired')
            } finally {
                setLoading(false)
            }
        }
        refresh()
    }, [])

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken, loading, error, success, setError, setSuccess }} >
            {!loading && children}
        </AuthContext.Provider>
    )
}