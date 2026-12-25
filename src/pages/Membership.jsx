import React from 'react'
import { FileText, Download, ExternalLink } from 'lucide-react'
import '../PageLayout.css'
import './Membership.css'

const MODULE_PDF_URL = '/media/tesseramento_27.pdf'
const INSTRUCTIONS_IMG_URL = '/images/Istruzione_Tesseramento.png'

const Membership = () => {
    return (
        <div className="membership-page">
            {/* Magenta Header Band matching the Navbar tab */}
            <header className="memb-hero">
                <div className="container">
                    <div className="memb-hero-copy">
                        <h1 className="memb-title">Tesseramento</h1>
                        <p className="memb-intro">
                            La tessera annuale al Noi Oratorio del Bondone permette di partecipare alle attività
                            in sicurezza e contribuisce a tenere vivo l’oratorio per i ragazzi e le famiglie del territorio.
                        </p>
                    </div>
                </div>
            </header>

            {/* Warm Cream Body — 2-Column Split */}
            <div className="container memb-body">
                <div className="memb-split">
                    {/* Left Column: Descriptive Copy + PDF Download */}
                    <section className="memb-content" aria-labelledby="memb-purpose-heading">
                        <div className="memb-block">
                            <h2 id="memb-purpose-heading">A cosa serve la tessera</h2>
                            <p>
                                Il tesseramento non è una semplice formalità: serve prima di tutto a garantire
                                la <strong>copertura assicurativa</strong> durante tutte le attività organizzate
                                dall’oratorio, come i sabati sera, il grest estivo e i campeggi.
                            </p>
                            <p>
                                La quota annuale rappresenta anche un <strong>sostegno concreto</strong> per
                                l’associazione, utile a coprire le spese di gestione quotidiane e a rendere
                                possibili le iniziative dedicate alla comunità.
                            </p>
                        </div>

                        <div className="memb-block">
                            <h2>Come compilare e consegnare il modulo</h2>
                            <ul className="memb-list">
                                <li>
                                    Scarica e stampa il PDF qui sotto (se è un <strong>nuovo tesseramento</strong>{' '}
                                    compila tutti i campi; per un <strong>rinnovo</strong> bastano quelli evidenziati
                                    nell’immagine a fianco).
                                </li>
                                <li>
                                    Consegna il modulo firmato in oratorio nei momenti dedicati.
                                </li>
                                <li>
                                    La quota associativa è di <strong>10€</strong>.
                                </li>
                            </ul>
                        </div>

                        <div className="memb-download-row">
                            <a
                                href={MODULE_PDF_URL}
                                download
                                className="memb-pdf-btn"
                            >
                                <Download size={19} strokeWidth={2.2} />
                                <span>Scarica il modulo PDF</span>
                            </a>
                            <a
                                href={MODULE_PDF_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="memb-pdf-secondary"
                            >
                                <FileText size={16} strokeWidth={2} />
                                <span>Apri nel browser</span>
                                <ExternalLink size={14} strokeWidth={2} />
                            </a>
                        </div>
                    </section>

                    {/* Right Column: Instructions Image */}
                    <aside className="memb-visual" aria-label="Istruzioni per la compilazione">
                        <figure className="memb-image-frame">
                            <a
                                href={INSTRUCTIONS_IMG_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="memb-image-link"
                                title="Apri l'immagine a schermo intero"
                            >
                                <img
                                    src={INSTRUCTIONS_IMG_URL}
                                    alt="Istruzioni per la compilazione del modulo di tesseramento 2026"
                                    className="memb-image"
                                />
                            </a>
                            <figcaption className="memb-caption">
                                Scheda istruzioni per la compilazione.{' '}
                                <a
                                    href={INSTRUCTIONS_IMG_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="memb-caption-link"
                                >
                                    Apri ingrandita
                                </a>
                            </figcaption>
                        </figure>
                    </aside>
                </div>
            </div>
        </div>
    )
}

export default Membership
