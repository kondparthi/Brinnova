import { useApp } from '../../context/AppContext'
import { WHATSAPP, PHONE_HREF } from '../../data/site'

export default function CTABanner() {
  const { openModal } = useApp()

  return (
    <section className="hidden sm:block py-5 bg-gradient-to-br from-[#0368a4] to-[#024f7e] relative overflow-hidden">
      {/* Decorative rings */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-x-1/3 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/5 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#e67424] bg-[#e67424]/15 border border-[#e67424]/30 px-3 py-1.5 rounded-full mb-5">
          Start Your Recovery Today
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
          Ready to Begin Your Recovery Journey?
        </h2>
        <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Speak with our care team today. We'll assess your needs and design a personalised rehabilitation plan within 24 hours.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => openModal()}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#e67424] hover:bg-[#c45e15] text-white font-bold rounded-lg transition-colors text-sm shadow-lg">
            <i className="fas fa-calendar-check" /> Book Appointment
          </button>
          <a href={PHONE_HREF}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-lg transition-colors text-sm">
            <i className="fas fa-phone-alt" /> +91 91005 55511
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25d366] hover:bg-[#1aad54] text-white font-bold rounded-lg transition-colors text-sm">
            <i className="fab fa-whatsapp text-lg" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
