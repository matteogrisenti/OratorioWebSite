import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 className="footer-heading">Noi Oratorio del Bondone APS</h3>
                        <p className="footer-address">
                            Piazza don Luigi Pedrolli n.4<br />
                            38123 Trento Italia
                        </p>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-label">Contatti</h4>
                        <ul className="footer-list">
                            <li>
                                <span className="footer-meta">Email</span>
                                <a href="mailto:oratorio.parrocchiedelbondone@gmail.com" className="footer-link">
                                    oratorio.parrocchiedelbondone@gmail.com
                                </a>
                            </li>
                            <li>
                                <span className="footer-meta">Prenotazioni</span>
                                <a href="mailto:prenotazionesale.oratorio@gmail.com" className="footer-link">
                                    prenotazionesale.oratorio@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-label">Social &amp; Sezioni</h4>
                        <ul className="footer-list">
                            <li>
                                <a
                                    href="https://www.instagram.com/noioratoriodelbondone/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-link footer-external"
                                >
                                    Instagram <ArrowUpRight size={14} strokeWidth={1.75} />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.facebook.com/noioratoriodelbondone/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-link footer-external"
                                >
                                    Facebook <ArrowUpRight size={14} strokeWidth={1.75} />
                                </a>
                            </li>
                            <li>
                                <Link to="/contatti" className="footer-link">
                                    Dove siamo
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Noi Oratorio del Bondone. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
