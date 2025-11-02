import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'
import '../styles/layout.css'
function Layout() {
    return (
        <div className='appLayout'>
            <div className="nav">
                <Navbar />
            </div>
            <div className="side">
                <Sidebar />

            </div>
            <div className="main">
                <Outlet />
            </div>
        </div>
    )
}

export default Layout