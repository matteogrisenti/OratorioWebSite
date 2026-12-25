import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lightbulb, Shield, Users, ArrowRight, ArrowDown, Check, Copy } from 'lucide-react'
import './Home.css'

const ORATORIO_EMAIL = 'oratorio.parrocchiedelbondone@gmail.com'

const INITIATIVES = [
    {
        id: 'sorveglianza',
        to: '/sorveglianza',
        title: 'Sorveglianza',
        description:
            'Aiutaci a tenere aperto l’oratorio. \n La tua disponibilità è preziosa per garantire questa bellissima opportunita per i nostri ragazzi.',
        cta: 'Partecipa',
        icon: Shield,
        toneClass: 'tone-surveillance',
    },
    {
        id: 'tesseramento',
        to: '/tesseramento',
        title: 'Tesseramento',
        description:
            'Il tesseramento, oltre che un modo per sostenere l’associazione, ci permette di svolgere tutte le attività in modo sicuro e "assicurato".',
        cta: 'Iscriviti',
        icon: Users,
        toneClass: 'tone-membership',
    },
    {
        id: 'mettiti-in-gioco',
        action: 'copy-email',
        title: 'Mettiti in gioco',
        description:
            'Hai un’idea, una proposta o un pensiero da condividere? Scrivici alla nostra email e aiutaci a far crescere l’oratorio.',
        cta: 'Copia email',
        icon: Lightbulb,
        toneClass: 'tone-play',
    },
]

const Home = () => {
    const [copied, setCopied] = useState(false)

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(ORATORIO_EMAIL)
        } catch {
            const tempInput = document.createElement('textarea')
            tempInput.value = ORATORIO_EMAIL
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
        <div className="home-page">
            {/* Full-Bleed Immersive Hero */}
            <section className="hero" aria-label="Benvenuti all'Oratorio del Bondone">
                <div className="hero-media" aria-hidden="true" />
                <div className="hero-scrim" aria-hidden="true" />

                <div className="container hero-layout">
                    <div className="hero-title-group">
                        <h1>Noi Oratorio del Bondone</h1>
                        <p className="hero-lead">
                            Uno spazio vivo di volontariato, incontro e condivisione per i ragazzi e le famiglie del territorio.
                        </p>
                    </div>

                    <div className="hero-bottom">
                        <div className="hero-actions">
                            <a href="#chi-siamo" className="hero-pill-glass">
                                <span>Scopri l'oratorio</span>
                                <ArrowDown size={17} strokeWidth={1.75} />
                            </a>
                            <Link to="/sorveglianza" className="hero-pill-glass hero-pill-surveillance">
                                <span>Genitori, partecipate alla sorveglianza</span>
                                <ArrowRight size={17} strokeWidth={1.9} />
                            </Link>
                        </div>

                        <div className="hero-aside">
                            <p className="hero-address">
                                Piazza don Luigi Pedrolli n.4<br />
                                38123 Trento
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Chi Siamo Section — Asymmetric 40/60 */}
            <section id="chi-siamo" className="about-section">
                <div className="container asymmetric-split">
                    <div className="about-heading-col">
                        <h2 className="home-section-title">Chi Siamo</h2>
                        <p className="about-caption">
                            Associazione di volontariato 
                        </p>
                    </div>

                    <div className="about-body-col">
                        <p className="about-lead">
                            Noi Oratorio del Bondone è un’associazione di volontariato che si dedica con passione a promuovere
                            l’importanza dello stare insieme, ispirandosi ai valori cristiani.
                        </p>
                        <p className="about-paragraph">
                            Attraverso una varietà di attività, come l’oratorio aperto, i campeggi, i grest estivi e molto altro,
                            l’associazione crea occasioni di condivisione e crescita per la comunità e per i suoi associati.
                        </p>
                    </div>
                </div>
            </section>

            {/* Initiatives Directory — Navbar-Inspired Colored Cards */}
            <section className="initiatives-section" aria-label="Attività e servizi dell'oratorio">
                <div className="container">
                    <div className="initiatives-header">
                        <h2 className="home-section-title">Partecipa alla vita dell’oratorio</h2>
                    </div>

                    <div className="initiatives-list">
                        {INITIATIVES.map((item) => {
                            const IconComponent = item.icon
                            return (
                                <article key={item.id} className={`initiative-row ${item.toneClass}`}>
                                    <div className="initiative-title-col">
                                        <span className="initiative-icon" aria-hidden="true">
                                            <IconComponent size={23} strokeWidth={2} />
                                        </span>
                                        <h3>{item.title}</h3>
                                    </div>

                                    <div className="initiative-detail-col">
                                        <p>
                                            {item.description}
                                        </p>
                                        {item.action === 'copy-email' ? (
                                            <button
                                                type="button"
                                                className="initiative-cta-pill"
                                                onClick={handleCopyEmail}
                                                aria-live="polite"
                                            >
                                                {copied ? (
                                                    <>
                                                        <span>Email copiata!</span>
                                                        <Check size={16} strokeWidth={2.2} />
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>{item.cta}</span>
                                                        <Copy size={16} strokeWidth={2} />
                                                    </>
                                                )}
                                            </button>
                                        ) : (
                                            <Link to={item.to} className="initiative-cta-pill">
                                                <span>{item.cta}</span>
                                                <ArrowRight size={16} strokeWidth={2} />
                                            </Link>
                                        )}
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
