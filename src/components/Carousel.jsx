import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Carousel.css'

const Carousel = ({ images, height = '400px' }) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1
        setCurrentIndex(newIndex)
    }

    const nextSlide = () => {
        const isLastSlide = currentIndex === images.length - 1
        const newIndex = isLastSlide ? 0 : currentIndex + 1
        setCurrentIndex(newIndex)
    }

    if (!images || images.length === 0) return null

    return (
        <div className="carousel-container" style={{ height }}>
            <div
                className="carousel-slide"
                style={{ backgroundImage: `url(${images[currentIndex]})` }}
                role="img"
                aria-label={`Immagine ${currentIndex + 1} di ${images.length}`}
            />

            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        className="carousel-arrow left"
                        onClick={prevSlide}
                        aria-label="Immagine precedente"
                    >
                        <ChevronLeft size={20} strokeWidth={1.75} />
                    </button>
                    <button
                        type="button"
                        className="carousel-arrow right"
                        onClick={nextSlide}
                        aria-label="Immagine successiva"
                    >
                        <ChevronRight size={20} strokeWidth={1.75} />
                    </button>

                    <div className="carousel-dots" role="tablist" aria-label="Seleziona immagine">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                role="tab"
                                aria-selected={index === currentIndex}
                                aria-label={`Mostra immagine ${index + 1}`}
                                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(index)}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default Carousel
