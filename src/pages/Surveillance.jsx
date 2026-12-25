import React from 'react'
import { Link } from 'react-router-dom'
import { FileSpreadsheet, ArrowUpRight } from 'lucide-react'
import '../PageLayout.css'
import './Surveillance.css'

const SHEET_URL =
    'https://docs.google.com/spreadsheets/d/1xKQTywQhrAxngvzIMIG4ZX63u0FfPzl1yJtu6mVlxDM/edit?usp=sharing'

const Surveillance = () => {
    return (
        <div className="surveillance-page">
            {/* Blue Header Band matching the Navbar tab */}
            <header className="surv-hero">
                <div className="container">
                    <div className="surv-hero-copy">
                        <h1 className="surv-title">Sorveglianza</h1>
                        <p className="surv-intro">
                            L’oratorio è aperto <strong>ogni sabato sera dalle 20:00 alle 23:00</strong>{' '}
                            grazie alla collaborazione di genitori e adulti. La tua presenza rende ogni serata
                            serena, sicura e accogliente per i ragazzi.
                        </p>
                    </div>
                </div>
            </header>

            {/* Warm Cream Body matching the Home page */}
            <div className="container surv-body">
                {/* Banner stagionale
                <div className="seasonal-banner">
                    <div className="seasonal-banner-ribbon"></div>
                    <div className="seasonal-banner-content">
                        <div className="seasonal-banner-icon">
                            <MoonStar size={28} />
                        </div>
                        <div className="seasonal-banner-text">
                            <strong>Attiva solo in inverno</strong>
                            <span>Durante il periodo estivo l'oratorio aperto il sabato sera è sospeso. Ci concentriamo sul <em>Grest</em> e sui <em>Campeggi</em>. Ci rivediamo in autunno! <Sun size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /></span>
                        </div>
                    </div>
                </div>
                */}

                <section className="surv-text-section" aria-label="Come funziona">
                    <h2>Come funziona</h2>
                    <ol className="surv-steps-list">
                        <li>
                            Segna il tuo nome e quello dei tuoi amici su un sabato scoperto.
                        </li>
                        <li>
                            Quel sabato sera il ritrovo è alle <strong>19:50</strong> in oratorio, dove un
                            membro dell’oratorio vi farà vedere come funziona il tutto nei primi minuti.
                        </li>
                    </ol>

                    <div className="surv-sheet-action">
                        <a
                            href={SHEET_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="surv-sheet-btn"
                        >
                            <FileSpreadsheet size={20} strokeWidth={2.1} />
                            <span>Apri il foglio Google Sheets</span>
                            <ArrowUpRight size={18} strokeWidth={2.2} />
                        </a>
                    </div>
                </section>

                <p className="surv-footer-note">
                    Vuoi spostare un turno o hai altre domande? Passa dalla pagina{' '}
                    <Link to="/contatti" className="surv-help-link">
                        Contatti
                    </Link>.
                </p>
            </div>
        </div>
    )
}

export default Surveillance
