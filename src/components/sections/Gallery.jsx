import { useState, useEffect, useCallback } from 'react'
import SectionHeader from '../ui/SectionHeader'

const GALLERY_IMAGES = [
  { src: '/assets/img/gallery/gallery-1.jpg', alt: 'Physiotherapy room' },
  { src: '/assets/img/gallery/gallery-2.jpg', alt: 'Rehabilitation gym' },
  { src: '/assets/img/gallery/gallery-3.jpg', alt: 'Nursing station' },
  { src: '/assets/img/gallery/gallery-4.jpg', alt: 'Patient room' },
  { src: '/assets/img/gallery/gallery-5.jpg', alt: 'Speech therapy lab' },
  { src: '/assets/img/gallery/gallery-6.jpg', alt: 'ICU step-down bay' },
  { src: '/assets/img/gallery/gallery-7.jpg', alt: 'Reception and lobby' },
  { src: '/assets/img/gallery/gallery-8.jpg', alt: 'Caregivers\' lounge' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  const closeLightbox = useCallback(() => setLightbox(null), [])
  const prevImage = useCallback(() => setLightbox((i) => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length), [])
  const nextImage = useCallback(() => setLightbox((i) => (i + 1) % GALLERY_IMAGES.length), [])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowLeft') prevImage()
      else if (e.key === 'ArrowRight') nextImage()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, closeLightbox, prevImage, nextImage])

  return (
    <section className="py-5 bg-[#f8fafc]" id="gallery">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Our Facilities"
          title="A Healing Environment by Design"
          desc="Purpose-built spaces that promote recovery — calm, clean, and equipped with the best rehabilitation technology."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {GALLERY_IMAGES.map((img, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              data-reveal data-delay={i * 50}
              className="group relative aspect-square rounded-xl overflow-hidden bg-[#e8f4fc] block">
              <img src={img.src} alt={img.alt} loading="lazy"
                onError={(e) => { e.currentTarget.style.opacity = '0.3' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <i className="fas fa-expand opacity-0 group-hover:opacity-100 transition-opacity text-white text-xl drop-shadow" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image lightbox: ${GALLERY_IMAGES[lightbox].alt}`}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}>
          <button
            aria-label="Close lightbox"
            className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl">
            <i className="fas fa-times" />
          </button>
          <button
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl"
            onClick={(e) => { e.stopPropagation(); prevImage() }}>
            <i className="fas fa-chevron-left" />
          </button>
          <img
            src={GALLERY_IMAGES[lightbox].src}
            alt={GALLERY_IMAGES[lightbox].alt}
            onError={(e) => { e.currentTarget.style.opacity = '0.3' }}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl"
            onClick={(e) => { e.stopPropagation(); nextImage() }}>
            <i className="fas fa-chevron-right" />
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {GALLERY_IMAGES[lightbox].alt}
          </p>
        </div>
      )}
    </section>
  )
}
