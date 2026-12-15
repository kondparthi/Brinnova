import GoogleRating from '../ui/GoogleRating'
import { testimonials } from '../../data/testimonials'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 text-yellow-400 text-sm">
      {Array.from({ length: Math.floor(count) }).map((_, i) => <i key={i} className="fas fa-star" />)}
      {count % 1 >= 0.4 && <i className="fas fa-star-half-alt" />}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Pill-style header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
            Patient Stories
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900">Real Recoveries, Real Results</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-7" data-reveal>
          {testimonials.map((t, i) => (
            <div key={t.id} data-delay={i * 100}
              className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0368a4] to-[#024f7e] flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-[#1a2332] text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.relation}</p>
                </div>
                <i className="fas fa-quote-right text-3xl text-[#e8f4fc] ml-auto" />
              </div>
              <Stars count={t.stars} />
              <p className="mt-3 text-sm text-gray-600 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <i className="fas fa-map-marker-alt text-[#0368a4]" /> {t.location}
                </span>
                <span className="text-xs font-semibold text-[#0368a4] bg-[#e8f4fc] px-2 py-1 rounded-full">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <GoogleRating className="justify-center" />
        </div>
      </div>
    </section>
  )
}
