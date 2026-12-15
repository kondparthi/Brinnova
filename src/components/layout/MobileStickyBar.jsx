import { PHONE_HREF, WHATSAPP } from '../../data/site'

export default function MobileStickyBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 shadow-[0_-2px_16px_rgba(0,0,0,.15)]">
      <a href={PHONE_HREF}
        className="flex flex-col items-center gap-1 py-3 bg-[#0368a4] text-white text-[11px] font-bold">
        <i className="fas fa-phone-alt text-base" />
        Call Now
      </a>
      <a href="/#book"
        className="flex flex-col items-center gap-1 py-3 bg-[#e67424] text-white text-[11px] font-bold">
        <i className="fas fa-calendar-check text-base" />
        Book Now
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 py-3 bg-[#25d366] text-white text-[11px] font-bold">
        <i className="fab fa-whatsapp text-base" />
        WhatsApp
      </a>
    </div>
  )
}
