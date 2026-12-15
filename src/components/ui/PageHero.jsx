import { useApp } from '../../context/AppContext'
import Breadcrumb from './Breadcrumb'

export default function PageHero({ eyebrow, title, subtitle, crumbs, bgClass = 'bg-gradient-to-br from-[#0368a4] to-[#024f7e]', showForm = false }) {
  const { openModal } = useApp()

  return (
    <section className={`relative pt-[96px] pb-10 overflow-hidden ${bgClass}`}>
      {/* Decorative circles */}
      <div aria-hidden="true" className="hidden sm:block absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div aria-hidden="true" className="hidden sm:block absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {crumbs && <div className="mb-5"><Breadcrumb crumbs={crumbs} /></div>}

        <div className="max-w-3xl">
          {eyebrow && (
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#e67424] mb-3 bg-[#e67424]/10 px-3 py-1.5 rounded-full border border-[#e67424]/30">
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-blue-100 leading-relaxed max-w-2xl mb-8">{subtitle}</p>
          )}
          {showForm && (
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => openModal()}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#e67424] hover:bg-[#c45e15] text-white font-bold rounded-lg transition-colors text-sm">
                <i className="fas fa-calendar-check" /> Book Appointment
              </button>
              <a href="tel:+919100555511"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-lg transition-colors text-sm">
                <i className="fas fa-phone-alt" /> +91 91005 55511
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
