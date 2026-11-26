import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/footer'
import Navbar from '../components/navbar'
import Sidebar from '../components/sidebar'

export default function SharedLayout() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div>
            <Navbar  setIsOpen={setIsOpen} />
            <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}
