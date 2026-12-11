import React, { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const NAV_ITEMS = [
    { to: '/', label: 'Home', end: true },
    { to: '/prenota-sale', label: 'Prenota Sale' },
    { to: '/sorveglianza', label: 'Sorveglianza' },
    { to: '/tesseramento', label: 'Tesseramento' },
    { to: '/contatti', label: 'Contatti' },
]

const Navbar = ({ isHome = false }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const overlayMode = isHome && !isScrolled && !isOpen

    return (
        <header className={`navbar ${overlayMode ? 'navbar-overlay' : 'navbar-solid'}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
                    <span className="logo-badge">
                        <img src="/images/logo.png" alt="Oratorio del Bondone" className="logo-img" />
                    </span>
                    <span className="logo-title">Oratorio del Bondone</span>
                </Link>

                <button
                    type="button"
                    className="menu-icon"
                    aria-label={isOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    {isOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
                </button>

                <nav aria-label="Navigazione principale" className={isOpen ? 'nav-drawer active' : 'nav-drawer'}>
                    <ul className="nav-menu">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.to} className="nav-item">
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    className={({ isActive }) =>
                                        `nav-links ${isActive ? 'is-active' : ''}`
                                    }
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
