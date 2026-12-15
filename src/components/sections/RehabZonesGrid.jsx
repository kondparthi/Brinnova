import { Link } from 'react-router-dom'

const REHAB_ZONES = [
  { to: '/rehab-zones/physiotherapy',         title: 'Physiotherapy',             icon: 'fas fa-walking' },
  { to: '/rehab-zones/robotic-rehabilitation',title: 'Robotic Rehabilitation',     icon: 'fas fa-robot' },
  { to: '/rehab-zones/exercise-gait-training',title: 'Exercise & Gait Training',   icon: 'fas fa-running' },
  { to: '/rehab-zones/occupational-therapy',  title: 'Occupational Therapy',       icon: 'fas fa-hands' },
  { to: '/rehab-zones/speech-therapy',        title: 'Speech & Swallow Therapy',   icon: 'fas fa-comment-medical' },
  { to: '/rehab-zones/electro-therapy',       title: 'Electrotherapy',             icon: 'fas fa-bolt' },
  { to: '/rehab-zones/long-term-icu',         title: 'Long-Term ICU & Medically Monitored Rehab Beds', icon: 'fas fa-heartbeat' },
]

export default function RehabZonesGrid() {
  return (
    <section className="py-16 bg-[#F5F9FF]" id="rehab-zones">
      <div className="max-w-7xl mx-auto px-6">

        {/* Split header */}
        <div className="grid lg:grid-cols-[1fr_0.9fr] lg:items-center gap-10 mb-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-3 py-1 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              Rehab Zones
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              Healing Beyond<br />Treatment
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mt-4">
              Brinnova stands as the best rehabilitation centre in Hyderabad, dedicated to providing advanced transitional care in a calm, pollution-free, and soothing environment. Our facility supports patients recovering from cancer treatments, neurological conditions, polytrauma, cardiovascular issues, and other complex medical conditions, to help them gradually transition back to everyday life with strength and confidence.
            </p>
            <Link
              to="/rehab-zones/physiotherapy"
              className="inline-flex items-center gap-3 mt-6 px-7 py-3.5 bg-[#0368a4] hover:bg-[#024f7e] text-white font-semibold rounded-full transition-colors text-sm shadow-md"
            >
              Explore All Therapies
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <i className="fas fa-arrow-right text-[11px]" />
              </span>
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl bg-white aspect-[16/10]">
            <img
              src="/assets/img/Home%20Page/Healing%20Beyond%20Treatment.png"
              alt="Brinnova rehab zones"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {REHAB_ZONES.map((zone) => (
            <Link
              key={zone.to}
              to={zone.to}
              className="group flex items-center gap-5 bg-white hover:bg-[#EBF4FC] border border-gray-100 hover:border-[#D0E8F5] rounded-2xl p-6 transition-colors duration-200"
            >
              {/* Icon box */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-[#0A3E6B] flex items-center justify-center">
                <i className={`${zone.icon} text-white text-xl`} />
              </div>
              {/* Title */}
              <p className="flex-1 font-bold text-gray-900 text-base leading-snug">
                {zone.title}
              </p>
              {/* Arrow */}
              <div className="shrink-0 w-9 h-9 rounded-full border-2 border-gray-300 group-hover:border-[#0368a4] group-hover:bg-[#0368a4] flex items-center justify-center transition-all duration-200">
                <i className="fas fa-arrow-right text-[11px] text-gray-400 group-hover:text-white transition-colors" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
