import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import "../../styles/category.css"
import { AuthContext } from '../context/AuthContext'
function Category() {
    const [categories, setCategories] = useState([])
    const { accessToken } = useContext(AuthContext)
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("http://localhost:3030/api/posts/categories", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-type": "application/json"
                    }
                })

                const data = await res.json()
                console.log(data)
                setCategories(data)
            } catch (error) {
                console.log(error)
            }
        }

        fetchData()
    }, [accessToken])
    return (
        <div className='categories'>
            <h2 className="listOfCategories">List of Categories</h2>
            <div className="categoriesGrid">

                {categories.length > 0 && categories.map((cat) => {
                    return (
                        <div className="category" key={cat.id}>
                            <h3>{cat.categoryName}</h3>
                            <p>{cat.Post_Categories.length} posts under this category</p>
                            <Link
                                to={`/categories/${cat.id}`}
                                state={{ cat }}
                            >
                                Expand
                            </Link>
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default Category