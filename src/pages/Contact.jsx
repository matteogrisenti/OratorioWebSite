import React from 'react'
import { MapPin, Mail } from 'lucide-react'
import '../PageLayout.css'
import './Contact.css'

const Contact = () => {
    return (
        <div className="contact-page">
            {/* Orange Header Band matching the Navbar tab */}
            <header className="cont-hero">
                <div className="container">
                    <div className="cont-hero-copy">
                        <h1 className="cont-title">Contatti</h1>
                        <p className="cont-intro">
                            Siamo sempre disponibili per rispondere alle tue domande e accoglierti nel nostro Oratorio.
                        </p>
                    </div>
                </div>
            </header>

            <div className="container cont-body">
                <div className="asymmetric-split contact-layout">
                    {/* Information Column (40%) */}
                    <div className="contact-details-list">
                        <div className="contact-item">
                            <span className="contact-icon-circle" aria-hidden="true">
                                <MapPin size={21} strokeWidth={2.1} />
                            </span>
                            <div className="contact-item-body">
                                <h2>Dove Siamo</h2>
                                <p>
                                    Piazza don Luigi Pedrolli n.4<br />
                                    38123 Trento, Italia
                                </p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon-circle" aria-hidden="true">
                                <Mail size={21} strokeWidth={2.1} />
                            </span>
                            <div className="contact-item-body">
                                <h2>Email Generale</h2>
                                <p>
                                    <a
                                        href="mailto:oratorio.parrocchiedelbondone@gmail.com"
                                        className="editorial-link contact-email"
                                    >
                                        oratorio.parrocchiedelbondone@gmail.com
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon-circle" aria-hidden="true">
                                <Mail size={21} strokeWidth={2.1} />
                            </span>
                            <div className="contact-item-body">
                                <h2>Prenotazione Sale</h2>
                                <p>
                                    <a
                                        href="mailto:prenotazionesale.oratorio@gmail.com"
                                        className="editorial-link contact-email"
                                    >
                                        prenotazionesale.oratorio@gmail.com
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Map Column (60%) */}
                    <div className="map-frame">
                        <div className="map-container">
                            <iframe
                                title="Mappa Oratorio del Bondone"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d489.29715481762986!2d11.061013164037549!3d46.073380248694505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4782710035f99fc5%3A0x23e922f6e33e41d!2sNOI%20Oratorio%20del%20Bondone!5e0!3m2!1sit!2suk!4v1778152987546!5m2!1sit!2suk"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
