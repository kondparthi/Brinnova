import { Link } from 'react-router-dom'
import { locations } from '../../data/locations'

const DISPLAY = [
  { slug: 'hitec-city',    cityLine: 'Hitech City,',       stateLine: 'Hyderabad, Telangana' },
  { slug: 'banjara-hills', cityLine: 'Banjara Hills,',     stateLine: 'Hyderabad, Telangana' },
  { slug: 'indore',        cityLine: 'Indore,',            stateLine: 'Madhya Pradesh' },
  { slug: 'bhubaneswar',   cityLine: 'Bhubaneswar,',       stateLine: 'Odisha' },
]

export default function LocationsStrip() {
  return (
    <section className="py-16 bg-[#EBF4FC]" id="locations">
      <div className="max-w-7xl mx-auto px-6">

        {/* Pill header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-4 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
            Our Branches
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900">
            World-Class Rehabilitation, Closer to You
          </h2>
        </div>

        {/* 2×2 grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {DISPLAY.map(({ slug, cityLine, stateLine }) => {
            const loc = locations.find((l) => l.slug === slug)
            if (!loc) return null
            return (
              <div key={slug} className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-extrabold text-gray-900 leading-tight mb-3">
                    {cityLine}<br />{stateLine}
                  </h3>
                  <p className="flex items-start gap-2 text-sm text-gray-500 leading-snug mb-5">
                    <i className="fas fa-map-marker-alt text-[#e67424] mt-0.5 shrink-0" />
                    {loc.address}
                  </p>
                  <a
                    href={loc.googleMaps || `https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#e67424] hover:text-[#c45e15] transition-colors"
                  >
                    Get Directions
                    <span className="w-7 h-7 rounded-full border border-[#e67424] flex items-center justify-center">
                      <i className="fas fa-arrow-right text-[10px]" />
                    </span>
                  </a>
                </div>

                {/* Image */}
                <div className="hidden sm:block shrink-0 w-[160px] h-[130px] rounded-xl overflow-hidden bg-[#e8f4fc]">
                  <img
                    src={loc.img}
                    alt={loc.fullTitle}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

