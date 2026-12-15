import { useState } from 'react'
import { videoTestimonials } from '../../data/testimonials'
import GoogleRating from '../ui/GoogleRating'

const VIDEOS = [
  ...videoTestimonials,
  // pad to at least 5 for the fan effect
  ...videoTestimonials,
]

function thumb(youtubeId) {
  return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
}

export default function VideoTestimonials() {
  const total = VIDEOS.length
  const [active, setActive] = useState(Math.floor(total / 2))
  const [playing, setPlaying] = useState(false)

  const prev = () => { setPlaying(false); setActive((a) => (a - 1 + total) % total) }
  const next = () => { setPlaying(false); setActive((a) => (a + 1) % total) }

  // indices: far-left, left, center, right, far-right
  const indices = [-2, -1, 0, 1, 2].map((offset) => (active + offset + total) % total)

  const cardStyle = (position) => {
    // position: -2, -1, 0, 1, 2
    const abs = Math.abs(position)
    const scale = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.62
    const translateX = position * 52  // % offset from center
    const zIndex = 10 - abs * 3
    const opacity = abs === 2 ? 0.55 : 1
    return {
      transform: `translateX(${translateX}%) scale(${scale})`,
      zIndex,
      opacity,
      transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.45s ease',
    }
  }

  const activeItem = VIDEOS[active]

  return (
    <section className="py-16 bg-[#EBF4FC] overflow-hidden">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-4 py-1.5 rounded-full mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
          Video Testimonials
        </span>
        <h2 className="text-4xl font-extrabold text-gray-900">Stories of Healing</h2>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center justify-center">

        {/* Prev arrow */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-4 sm:left-10 z-30 w-11 h-11 rounded-full border-2 border-gray-300 bg-white/80 hover:border-[#0368a4] hover:bg-white flex items-center justify-center text-gray-500 hover:text-[#0368a4] transition-all shadow-sm"
        >
          <i className="fas fa-chevron-left text-sm" />
        </button>

        {/* Fan of cards */}
        <div className="relative flex items-center justify-center w-full max-w-5xl mx-auto h-[520px] px-20">
          {indices.map((vidIdx, i) => {
            const position = i - 2  // -2, -1, 0, 1, 2
            const item = VIDEOS[vidIdx]
            const isCenter = position === 0

            return (
              <div
                key={`${vidIdx}-${i}`}
                onClick={() => !isCenter ? setActive(vidIdx) : undefined}
                className="absolute w-[220px] sm:w-[260px] cursor-pointer"
                style={cardStyle(position)}
              >
                <div className="rounded-2xl overflow-hidden shadow-xl bg-white aspect-[9/16] relative">
                  {/* Thumbnail */}
                  <img
                    src={thumb(item.youtubeId)}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.opacity = '0' }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" />

                  {/* Center card play button */}
                  {isCenter && !playing && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setPlaying(true) }}
                      className="absolute inset-0 flex items-center justify-center"
                      aria-label="Play video"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#e67424] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                        <i className="fas fa-play text-white text-xl ml-1" />
                      </div>
                    </button>
                  )}

                  {/* View count badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-semibold bg-black/40 px-2 py-1 rounded-full">
                    <i className="fas fa-eye text-[10px]" />
                    {item.views || (600 + vidIdx * 37)}
                  </div>
                </div>
              </div>
            )
          })}

          {/* YouTube iframe overlay for active playing */}
          {playing && (
            <div className="absolute z-50 w-[220px] sm:w-[260px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${activeItem.youtubeId}?autoplay=1&rel=0`}
                title={activeItem.title}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}
        </div>

        {/* Next arrow */}
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-4 sm:right-10 z-30 w-11 h-11 rounded-full border-2 border-gray-300 bg-white/80 hover:border-[#0368a4] hover:bg-white flex items-center justify-center text-gray-500 hover:text-[#0368a4] transition-all shadow-sm"
        >
          <i className="fas fa-chevron-right text-sm" />
        </button>
      </div>

      {/* Google Rating */}
      <div className="mt-10 text-center">
        <GoogleRating className="justify-center" />
      </div>
    </section>
  )
}
