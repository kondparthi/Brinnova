import { WHATSAPP, PHONE_HREF } from '../../data/site'

export default function FloatingButtons() {
  return (
    <div className="hidden lg:flex fixed right-5 bottom-8 z-40 flex-col gap-3">
      {/* WhatsApp */}
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-2xl animate-[wa-pulse_2.5s_ease-in-out_infinite]">
        <i className="fab fa-whatsapp" />
      </a>

      {/* Phone */}
      <a href={PHONE_HREF} aria-label="Call us"
        className="w-14 h-14 rounded-full bg-[#0368a4] text-white flex items-center justify-center shadow-lg hover:scale-110 hover:bg-[#024f7e] transition-all text-xl">
        <i className="fas fa-phone-alt" />
      </a>
    </div>
  )
}
