import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Shield, Users, ArrowRight, ArrowDown } from 'lucide-react'
import './Home.css'

const INITIATIVES = [
    {
        to: '/prenota-sale',
        title: 'Prenota Sale',
        description:
            "Le sale dell'oratorio sono a disposizione della comunità per compleanni, riunioni e attività.",
        cta: 'Scopri di più',
        icon: Calendar,
        toneClass: 'tone-booking',
    },
    {
        to: '/sorveglianza',
        title: 'Sorveglianza',
        description:
            'Aiutaci a tenere aperto l’oratorio. La tua disponibilità è preziosa per garantire un ambiente sicuro.',
        cta: 'Partecipa',
        icon: Shield,
        toneClass: 'tone-surveillance',
    },
    {
        to: '/tesseramento',
        title: 'Tesseramento',
        description:
            'Entra a far parte della nostra famiglia. Il tesseramento sostiene le attività e ti rende partecipe.',
        cta: 'Iscriviti',
        icon: Users,
        toneClass: 'tone-membership',
    },
]

const Home = () => {
    return (
        <div className="home-page">
            {/* Full-Bleed Immersive Hero */}
            <section className="hero" aria-label="Benvenuti all'Oratorio del Bondone">
                <div className="hero-media" aria-hidden="true" />
                <div className="hero-scrim" aria-hidden="true" />

                <div className="container hero-layout">
                    <div className="hero-content">
                        <h1>Noi Oratorio del Bondone</h1>
                        <p className="hero-lead">
                            Uno spazio vivo di volontariato, incontro e condivisione per i ragazzi e le famiglie del territorio.
                        </p>
                        <div className="hero-actions">
                            <a href="#chi-siamo" className="hero-pill-glass">
                                <span>Scopri l'oratorio</span>
                                <ArrowDown size={17} strokeWidth={1.75} />
                            </a>
                            <Link to="/prenota-sale" className="hero-link-subtle">
                                <span>Prenota una sala</span>
                                <ArrowRight size={16} strokeWidth={1.75} />
                            </Link>
                        </div>
                    </div>

                    <div className="hero-aside">
                        <p className="hero-address">
                            Piazza don Luigi Pedrolli n.4<br />
                            38123 Trento
                        </p>
                    </div>
                </div>
            </section>

            {/* Chi Siamo Section — Asymmetric 40/60 */}
            <section id="chi-siamo" className="about-section">
                <div className="container asymmetric-split">
                    <div className="about-heading-col">
                        <h2 className="home-section-title">Chi Siamo</h2>
                        <p className="about-caption">
                            Associazione di volontariato APS sul Monte Bondone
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

            {/* Initiatives Directory — Staggered Dusty Pastel Rows */}
            <section className="initiatives-section" aria-label="Attività e servizi dell'oratorio">
                <div className="container">
                    <div className="initiatives-header">
                        <h2 className="home-section-title">Partecipa alla vita dell’oratorio</h2>
                    </div>

                    <div className="initiatives-list">
                        {INITIATIVES.map((item) => {
                            const IconComponent = item.icon
                            return (
                                <article key={item.to} className={`initiative-row ${item.toneClass}`}>
                                    <div className="initiative-title-col">
                                        <span className="initiative-icon" aria-hidden="true">
                                            <IconComponent size={22} strokeWidth={1.6} />
                                        </span>
                                        <h3>{item.title}</h3>
                                    </div>

                                    <div className="initiative-detail-col">
                                        <p>{item.description}</p>
                                        <Link to={item.to} className="btn-editorial initiative-cta">
                                            <span>{item.cta}</span>
                                            <ArrowRight size={16} strokeWidth={1.75} />
                                        </Link>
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
