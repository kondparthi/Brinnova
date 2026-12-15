import { PHONE_HREF, PHONE, EMAIL_HREF, EMAIL, socials } from '../../data/site'

export default function TopBar() {
  return (
    <div className="hidden md:block bg-[#1a2332] text-white text-xs py-2">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-6 text-gray-300">
          <span className="flex items-center gap-1.5">
            <i className="fas fa-map-marker-alt text-[#e67424]" />
            HITEC City &amp; Banjara Hills, Hyderabad
          </span>
          <span className="flex items-center gap-1.5">
            <i className="fas fa-clock text-[#e67424]" />
            Open 24 × 7
          </span>
          <span className="flex items-center gap-1.5">
            <i className="fas fa-star text-yellow-400" />
            4.6 ★ &nbsp;(12,280+ reviews)
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a href={PHONE_HREF} className="flex items-center gap-1.5 text-white hover:text-[#e67424] transition-colors font-semibold">
            <i className="fas fa-phone-alt text-[#e67424]" />
            {PHONE}
          </a>
          <a href={EMAIL_HREF} className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors">
            <i className="fas fa-envelope" />
            {EMAIL}
          </a>
          <div className="flex items-center gap-3 pl-4 border-l border-white/20">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                aria-label={s.label}
                className="text-gray-400 hover:text-white transition-colors text-sm">
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
