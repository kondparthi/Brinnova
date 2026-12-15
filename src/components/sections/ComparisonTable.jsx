import { useApp } from '../../context/AppContext'

const FEATURES = [
  'Robotics',
  'Critical Care Team 24X7',
  'Long Term ICU',
  'Ventilators (Invasive)',
  'Dialysis',
  'Multi-Disciplinary Team',
  'Central Oxygen & Suction',
  '5 Star Ambience',
]

function Check() {
  return (
    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mx-auto">
      <i className="fas fa-check text-white text-sm" />
    </div>
  )
}

function Cross() {
  return (
    <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center mx-auto">
      <i className="fas fa-times text-white text-sm" />
    </div>
  )
}

export default function ComparisonTable() {
  const { openModal } = useApp()

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        {/* Split header */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 mb-12">
          <div className="lg:w-1/2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              Why Brinnova Stands Apart
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              See The Difference<br />In Care.
            </h2>
          </div>
          <div className="lg:w-1/2 lg:pt-10">
            <p className="text-gray-500 text-sm leading-relaxed">
              Recognised as the best rehabilitation center in Hyderabad, Brinnova offers advanced infrastructure, robotics-enabled recovery, and expert medical teams. As one of the trusted physiotherapy centres in Hyderabad, Brinnova combines specialised therapies and critical care support to help patients recover and return to life with confidence.
            </p>
          </div>
        </div>

        {/* Table — column-first layout for continuous gradient */}
        <div className="w-full flex">

          {/* Col 1 — Feature names */}
          <div className="flex-1 min-w-0">
            {/* Header spacer */}
            <div className="h-10 mb-2" />
            {FEATURES.map((feature, i) => (
              <div key={feature} className={`flex items-center py-4 sm:py-5 ${i > 0 ? 'border-t border-gray-200' : ''}`}>
                <span className="text-gray-900 font-semibold text-sm sm:text-base leading-snug pr-2">{feature}</span>
              </div>
            ))}
            {/* Bottom border + button spacer */}
            <div className="border-t border-gray-200 mt-0 h-16" />
          </div>

          {/* Col 2 — Brinnova (continuous gradient) */}
          <div
            className="w-[90px] sm:w-[140px] lg:w-[180px] shrink-0 rounded-t-2xl"
            style={{ background: 'linear-gradient(to bottom, rgba(249,163,100,0.55) 0%, rgba(249,163,100,0.04) 100%)' }}
          >
            {/* Header */}
            <div className="h-10 mb-2 flex items-center justify-center">
              <span className="text-xs sm:text-sm lg:text-base font-bold text-[#0368a4] text-center leading-tight px-1">Brinnova</span>
            </div>
            {FEATURES.map((feature, i) => (
              <div key={feature} className={`flex items-center justify-center py-4 sm:py-5 ${i > 0 ? 'border-t border-gray-200/60' : ''}`}>
                <div className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full bg-green-500 flex items-center justify-center mx-auto">
                  <i className="fas fa-check text-white text-xs sm:text-sm" />
                </div>
              </div>
            ))}
            <div className="border-t border-gray-200/60 flex items-center justify-center pt-4 pb-3">
              <button
                onClick={() => openModal()}
                className="inline-flex items-center gap-1.5 bg-[#e67424] hover:bg-[#c45e15] text-white font-semibold text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-colors"
              >
                <span className="hidden sm:inline">Reach Us</span>
                <span className="sm:hidden">Go</span>
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <i className="fas fa-arrow-right text-[9px] sm:text-[10px]" />
                </span>
              </button>
            </div>
          </div>

          {/* Col 3 — Other Rehabs */}
          <div className="w-[90px] sm:w-[140px] lg:w-[180px] shrink-0">
            {/* Header */}
            <div className="h-10 mb-2 flex items-center justify-center">
              <span className="text-xs sm:text-sm lg:text-base font-bold text-[#0368a4] text-center leading-tight px-1">Other Rehabs</span>
            </div>
            {FEATURES.map((feature, i) => (
              <div key={feature} className={`flex items-center justify-center py-4 sm:py-5 ${i > 0 ? 'border-t border-gray-200' : ''}`}>
                <div className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full bg-red-500 flex items-center justify-center mx-auto">
                  <i className="fas fa-times text-white text-xs sm:text-sm" />
                </div>
              </div>
            ))}
            <div className="border-t border-gray-200 h-16" />
          </div>

        </div>
      </div>
    </section>
  )
}
