import React from 'react'
import { FileSpreadsheet, Clock, ArrowUpRight } from 'lucide-react'
import '../PageLayout.css'
import './Surveillance.css'

const Surveillance = () => {
    return (
        <div className="editorial-page surveillance-page">
            <header className="page-header">
                <div className="container page-header-grid">
                    <h1 className="page-title">Sorveglianza</h1>
                    <p className="page-intro">
                        Ogni sabato sera dalle 20:00, l'oratorio è aperto per offrire ai ragazzi
                        un luogo sicuro dove incontrarsi e trascorrere del tempo insieme.
                    </p>
                </div>
            </header>

            <div className="container">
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

                <div className="asymmetric-split surveillance-layout">
                    <aside className="surveillance-schedule">
                        <div className="schedule-badge">
                            <Clock size={18} strokeWidth={1.75} />
                            <span>Ogni sabato sera dalle 20:00</span>
                        </div>
                        <p className="surveillance-lead">
                            Per rendere possibile questa iniziativa, abbiamo bisogno della collaborazione di tutti.
                            Ogni sera è fondamentale la presenza di alcuni adulti per sorvegliare i ragazzi
                            e garantire che il tutto si svolga in modo sereno.
                        </p>
                    </aside>

                    <section className="surveillance-action-card" aria-label="Inserisci la tua disponibilità">
                        <h2>Dai la tua disponibilità</h2>
                        <p>
                            Se vuoi contribuire, puoi dare la tua disponibilità inserendo il tuo nome
                            nel file Excel qui accanto, nella data che preferisci.
                        </p>

                        <div className="surveillance-cta-row">
                            <a
                                href="https://docs.google.com/spreadsheets/d/1xKQTywQhrAxngvzIMIG4ZX63u0FfPzl1yJtu6mVlxDM/edit?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-editorial btn-editorial-accent"
                            >
                                <FileSpreadsheet size={18} strokeWidth={1.75} />
                                <span>Sorveglianza</span>
                                <ArrowUpRight size={16} strokeWidth={1.75} />
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Surveillance
