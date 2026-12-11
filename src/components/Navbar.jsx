import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const NAV_ITEMS = [
    { to: '/', label: 'Home', variant: 'home', end: true },
    { to: '/prenota-sale', label: 'Prenota Sale', variant: 'booking' },
    { to: '/sorveglianza', label: 'Sorveglianza', variant: 'surveillance' },
    { to: '/tesseramento', label: 'Tesseramento', variant: 'membership' },
    { to: '/contatti', label: 'Contatti', variant: 'contact' },
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => setIsOpen(false)

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <img src="/images/logo.png" alt="Oratorio del Bondone" className="logo-img" />
                    <span>Oratorio del Bondone</span>
                </Link>

                <button
                    type="button"
                    className="menu-icon"
                    aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>

                <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
                    {NAV_ITEMS.map(({ to, label, variant, end }) => (
                        <li className="nav-item" key={to}>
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
            </div>
        </nav>
    )
}

export default Navbar
