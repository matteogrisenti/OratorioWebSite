import React, { useState } from 'react'
import Carousel from '../components/Carousel'
import { FileText, Copy, Check, ArrowUpRight } from 'lucide-react'
import '../PageLayout.css'
import './Booking.css'

const BOOKING_EMAIL = 'prenotazionesale.oratorio@gmail.com'
const REGULATION_PDF_URL = '/media/regolamento_sale.pdf'
const PLANIMETRY_IMG_URL = '/images/piantina.png'

const IMAGES_SALA_GIOCHI = [
    '/images/sala_giochi/image_1.png',
    '/images/sala_giochi/image_2.png',
    '/images/sala_giochi/image_3.png',
]

const IMAGES_SALA_POLIVALENTE = [
    '/images/sala_polivalente/image_1.png',
    '/images/sala_polivalente/image_2.png',
    '/images/sala_polivalente/image_3.png',
]

const Booking = () => {
    const [copied, setCopied] = useState(false)

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(BOOKING_EMAIL)
        } catch {
            const tempInput = document.createElement('textarea')
            tempInput.value = BOOKING_EMAIL
            tempInput.setAttribute('readonly', '')
            tempInput.style.position = 'absolute'
            tempInput.style.left = '-9999px'
            document.body.appendChild(tempInput)
            tempInput.select()
            document.execCommand('copy')
            document.body.removeChild(tempInput)
        }
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
    }

    return (
        <div className="booking-page">
            {/* Yellow Header Band matching the Navbar tab */}
            <header className="sale-hero">
                <div className="container">
                    <div className="sale-hero-copy">
                        <h1 className="sale-title">Sale</h1>
                        <p className="sale-intro">
                            Due spazi accoglienti e versatili pensati per momenti di gioco, riunioni,
                            incontri e iniziative insieme alla comunità.
                        </p>
                    </div>
                </div>
            </header>

            {/* Warm Cream Body */}
            <div className="container sale-body">
                {/* Sala Giochi */}
                <section className="room-band" aria-labelledby="sala-giochi-title">
                    <div className="room-media">
                        <Carousel images={IMAGES_SALA_GIOCHI} height="clamp(220px, 24vw, 300px)" />
                    </div>
                    <div className="room-details">
                        <h2 id="sala-giochi-title">Sala Giochi</h2>
                        <p className="room-description">
                            La sala giochi è fornita di vari giochi come calcetti e tavoli da ping-pong.
                            Accesso diretto al bagno e alla cucina.
                        </p>
                    </div>
                </section>

                <hr className="sale-divider" />

                {/* Sala Polivalente */}
                <section className="room-band room-band-reverse" aria-labelledby="sala-polivalente-title">
                    <div className="room-media">
                        <Carousel images={IMAGES_SALA_POLIVALENTE} height="clamp(220px, 24vw, 300px)" />
                    </div>
                    <div className="room-details">
                        <h2 id="sala-polivalente-title">Sala Polivalente</h2>
                        <p className="room-description">
                            Ampio spazio vuoto provvisto di impianto audio con microfono e videoproiettore.
                        </p>
                    </div>
                </section>

                <hr className="sale-divider" />

                {/* Planimetry & Combined Spaces */}
                <section className="sale-planimetry" aria-labelledby="altre-info-title">
                    <div className="planimetry-info">
                        <h2 id="altre-info-title" className="sale-section-heading">
                            Spazi comunicanti
                        </h2>
                        <p className="planimetry-text">
                            Le due sale possono anche essere utilizzate insieme: sono separate da un separé
                            rimovibile che permette di ottenere un ampio spazio unico.
                        </p>
                    </div>

                    <figure className="planimetry-frame">
                        <a
                            href={PLANIMETRY_IMG_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="planimetry-link"
                            title="Apri la planimetria ingrandita"
                        >
                            <img
                                src={PLANIMETRY_IMG_URL}
                                alt="Planimetria delle sale dell'oratorio"
                                className="planimetry-image"
                            />
                        </a>
                        <figcaption className="planimetry-caption">Planimetria degli spazi</figcaption>
                    </figure>
                </section>

                {/* Final Compact Community Note */}
                <section className="sale-note" aria-label="Informazioni sulla disponibilità delle sale">
                    <div className="sale-note-copy">
                        <p>
                            L’oratorio mette le proprie sale a disposizione della comunità. Per informazioni
                            o per concordarne l’utilizzo scrivi a{' '}
                            <strong>{BOOKING_EMAIL}</strong>.
                        </p>
                    </div>

                    <div className="sale-note-actions">
                        <button
                            type="button"
                            className="sale-copy-btn"
                            onClick={handleCopyEmail}
                            aria-live="polite"
                        >
                            {copied ? (
                                <>
                                    <Check size={16} strokeWidth={2.2} />
                                    <span>Email copiata!</span>
                                </>
                            ) : (
                                <>
                                    <Copy size={16} strokeWidth={2} />
                                    <span>Copia email</span>
                                </>
                            )}
                        </button>

                        <a
                            href={REGULATION_PDF_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sale-reg-link"
                        >
                            <FileText size={16} strokeWidth={2} />
                            <span>Regolamento (PDF)</span>
                            <ArrowUpRight size={14} strokeWidth={2} />
                        </a>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Booking
