import React from 'react'
import Carousel from '../components/Carousel'
import { FileText, Mail, ArrowUpRight } from 'lucide-react'
import '../PageLayout.css'
import './Booking.css'

const Booking = () => {
    const imagesSalaGiochi = [
        '/images/sala_giochi/image_1.png',
        '/images/sala_giochi/image_2.png',
        '/images/sala_giochi/image_3.png',
    ]

    const imagesSalaPolivalente = [
        '/images/sala_polivalente/image_1.png',
        '/images/sala_polivalente/image_2.png',
        '/images/sala_polivalente/image_3.png',
    ]

    return (
        <div className="editorial-page booking-page">
            <header className="page-header">
                <div className="container page-header-grid">
                    <h1 className="page-title">Prenota Sale</h1>
                    <p className="page-intro">
                        L’associazione mette a disposizione le due sale dell’oratorio all’intera comunità.
                        Qui potrete trovare una galleria delle due sale.
                    </p>
                </div>
            </header>

            <div className="container">
                {/* Sala Giochi — 60/40 Asymmetric Split */}
                <section className="room-band" aria-labelledby="sala-giochi-title">
                    <div className="room-media">
                        <Carousel images={imagesSalaGiochi} height="clamp(240px, 32vw, 380px)" />
                    </div>
                    <div className="room-details">
                        <span className="room-pill">Svago</span>
                        <h2 id="sala-giochi-title">Sala Giochi</h2>
                        <p className="room-description">
                            La sala giochi è fornita di vari giochi come calcetti e tavoli da ping-pong.
                            Accesso diretto al bagno e alla cucina.
                        </p>
                    </div>
                </section>

                <hr className="hairline-divider" />

                {/* Sala Polivalente — 40/60 Reversed Split on Desktop */}
                <section className="room-band room-band-reverse" aria-labelledby="sala-polivalente-title">
                    <div className="room-media">
                        <Carousel images={imagesSalaPolivalente} height="clamp(240px, 32vw, 380px)" />
                    </div>
                    <div className="room-details">
                        <span className="room-pill">Eventi</span>
                        <h2 id="sala-polivalente-title">Sala Polivalente</h2>
                        <p className="room-description">
                            Ampio spazio vuoto provvisto di impianto audio con microfono e videoproiettore.
                        </p>
                    </div>
                </section>

                {/* Booking Contact & Regulations Band */}
                <section className="booking-actions-band" aria-label="Richiesta prenotazione e regolamento">
                    <div className="booking-contact-col">
                        <p className="booking-action-label">
                            Per richiedere una prenotazione scrivere alla email:
                        </p>
                        <a
                            href="mailto:prenotazionesale.oratorio@gmail.com"
                            className="editorial-link booking-email-link"
                        >
                            <Mail size={20} strokeWidth={1.75} />
                            <span>prenotazionesale.oratorio@gmail.com</span>
                        </a>
                    </div>

                    <div className="booking-regulation-col">
                        <a
                            href="/media/regolamento_sale.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-editorial btn-pdf"
                        >
                            <FileText size={18} strokeWidth={1.75} />
                            <span>Scarica Regolamento</span>
                            <ArrowUpRight size={16} strokeWidth={1.75} />
                        </a>
                    </div>
                </section>

                <hr className="hairline-divider" />

                {/* General Info & Planimetry — 40/60 Asymmetric Split */}
                <section className="asymmetric-split planimetry-section" aria-labelledby="altre-info-title">
                    <div className="planimetry-info">
                        <h2 id="altre-info-title" className="booking-section-heading">
                            Altre informazioni
                        </h2>
                        <p className="planimetry-text">
                            Le sale possono anche essere prenotate insieme.
                            Sono separate da un separé rimovibile che permette di ottenere un ampio spazio unico.
                        </p>
                    </div>

                    <figure className="planimetry-frame">
                        <figcaption className="planimetry-caption">Planimetria spazi</figcaption>
                        <img
                            src="/images/piantina.png"
                            alt="Planimetria"
                            className="planimetry-image"
                        />
                    </figure>
                </section>
            </div>
        </div>
    )
}

export default Booking
