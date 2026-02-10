import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import btnHandlers from '../../../btnHandlers.js'

function Posts({ posts, token, setError, setSuccess, action, toggle }) {

    if (posts.length === 0) {
        return <p>there is no posts yet</p>
    }
    return (
        <div className='publishedPost-wrapper'>
            <div className="published-posts">
                {posts.map((post) => {
                    return (
                        <div className="post" key={post.id}>
                            <img src={post.imageUrl || null} alt="post image" />
                            <h2>{post.title} </h2>
                            {/* <p> by {post.author.username}</p> */}
                            <div className="actions">
                                <button className="action publish" onClick={() => { btnHandlers.TogglePublish(post.id, token, toggle, setError, setSuccess) }}>{action}</button>
                                <button className="action edit"><NavLink to={`/posts/${post.id}/edit`}>Edit</NavLink></button>
                                <button className="action dlt" onClick={() => btnHandlers.deletePost(post.id, setError, setSuccess, token, post.imageUrl)}>Delete</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Posts