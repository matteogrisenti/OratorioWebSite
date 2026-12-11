import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const ROUTE_THEMES = {
    '/': 'theme-home',
    '/prenota-sale': 'theme-booking',
    '/sorveglianza': 'theme-surveillance',
    '/tesseramento': 'theme-membership',
    '/contatti': 'theme-contact',
}

const Layout = () => {
    const { pathname } = useLocation()
    const themeClass = ROUTE_THEMES[pathname] || 'theme-home'
    const isHome = pathname === '/'

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [pathname])

    return (
        <div className={`app-shell ${themeClass}`}>
            <Navbar isHome={isHome} />
            <main className="app-main">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout
