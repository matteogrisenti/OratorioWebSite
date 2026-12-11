import React from 'react'
import { FileText, ArrowUpRight } from 'lucide-react'
import '../PageLayout.css'
import './Membership.css'

const Membership = () => {
    return (
        <div className="editorial-page membership-page">
            <header className="page-header">
                <div className="container page-header-grid">
                    <h1 className="page-title">Tesseramento</h1>
                    <p className="page-intro">
                        Qui potrete scaricare il PDF del modulo di Tesseramento al NOI Oratorio del Bondone.
                    </p>
                </div>
            </header>

            <div className="container">
                {/* Benefits Section — 40/60 Asymmetric Split */}
                <section className="asymmetric-split benefits-section" aria-labelledby="benefits-heading">
                    <div>
                        <h2 id="benefits-heading" className="membership-section-heading">
                            Perché tesserarsi?
                        </h2>
                    </div>

                    <div className="benefits-list">
                        <article className="benefit-row">
                            <h3>Assicurazione</h3>
                            <p>Copertura assicurativa durante tutte le attività organizzate dall'oratorio.</p>
                        </article>
                        {/* <article className="benefit-row">
                            <h3>Agevolazioni</h3>
                            <p>Prezzi vantaggiosi per le gite, i campi estivi e tutte le proposte dell'oratorio.</p>
                        </article> */}
                        <article className="benefit-row">
                            <h3>Sostegno</h3>
                            <p>Contribuisci concretamente alle spese di gestione e alle iniziative per i ragazzi.</p>
                        </article>
                    </div>
                </section>

                {/* Download Section */}
                <section className="download-band" aria-label="Modulo di tesseramento">
                    <div className="download-copy">
                        <p>
                            Una volta scaricato e stampato, compilalo in tutte le sue voci
                            e consegnalo nei momenti dedicati.
                        </p>
                        <p className="membership-fee">
                            NB: la quota associativa è di 10€
                        </p>
                    </div>

                    <div className="download-action">
                        <a
                            href="/media/modulo_tesseramento_26.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-editorial btn-pdf"
                        >
                            <FileText size={18} strokeWidth={1.75} />
                            <span>Tesseramento</span>
                            <ArrowUpRight size={16} strokeWidth={1.75} />
                        </a>
                    </div>
                </section>

                <hr className="hairline-divider" />

                {/* Instructions Section — 40/60 Asymmetric Split */}
                <section className="asymmetric-split instructions-section" aria-labelledby="instructions-heading">
                    <div>
                        <h2 id="instructions-heading" className="membership-section-heading">
                            Istruzioni per la compilazione
                        </h2>
                        <p className="instructions-note">
                            Segui i passaggi indicati nella scheda qui accanto per completare correttamente il modulo prima della consegna.
                        </p>
                    </div>

                    <figure className="instructions-frame">
                        <img
                            src="/images/Istruzione_Tesseramento.png"
                            alt="Istruzioni Tesseramento"
                            className="instructions-image"
                        />
                    </figure>
                </section>
            </div>
        </div>
    )
}

export default Membership
