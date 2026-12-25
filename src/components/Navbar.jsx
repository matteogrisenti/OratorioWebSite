import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const NAV_ITEMS = [
    { to: '/', label: 'Home', variant: 'home', end: true },
    { to: '/sorveglianza', label: 'Sorveglianza', variant: 'surveillance' },
    { to: '/tesseramento', label: 'Tesseramento', variant: 'membership' },
    { to: '/prenota-sale', label: 'Sale', variant: 'booking' },
    { to: '/contatti', label: 'Contatti', variant: 'contact' },
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => setIsOpen(false)

    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <span className="logo-badge">
                        <img src="/images/logo.png" alt="Noi Oratorio del Bondone" className="logo-img" />
                    </span>
                    <span className="logo-title">Noi Oratorio del Bondone</span>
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
                        {NAV_ITEMS.map(({ to, label, variant, end }) => (
                            <li key={to} className="nav-item">
                                <NavLink
                                    to={to}
                                    end={end}
                                    className={({ isActive }) =>
                                        `nav-links nav-tab-${variant}${isActive ? ' active' : ''}`
                                    }
                                    onClick={closeMenu}
                                >
                                    {label}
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