import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useStickyHeader } from '../../hooks/useStickyHeader'
import { PHONE_HREF, PHONE, WHATSAPP, conditionLinks, locationLinks, aboutLinks, rehabZoneLinks } from '../../data/site'

function DropdownMenu({ items }) {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 z-50">
      <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 min-w-[220px]">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#0368a4] transition-colors">
            {item.label}
            {item.badge && (
              <span className="ml-auto text-[10px] bg-[#e67424] text-white px-1.5 py-0.5 rounded-full font-bold">{item.badge}</span>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

function MegaMenu() {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 z-50 w-[480px]">
      <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-5">
        <p className="text-[10px] font-bold tracking-widest uppercase text-[#e67424] mb-3">Conditions We Treat</p>
        <div className="grid grid-cols-2 gap-x-4">
          {conditionLinks.map((item) => (
            <NavLink key={item.to} to={item.to}
              className="flex items-center gap-2 py-2 text-sm text-gray-700 hover:text-[#0368a4] transition-colors border-b border-gray-50 last:border-0">
              <i className="fas fa-chevron-right text-[8px] text-[#0368a4] shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <Link to="/contact" className="text-xs font-semibold text-[#0368a4] hover:text-[#024f7e]">
            View All Services &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}

function RehabZoneMenu() {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 z-50">
      <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 min-w-[240px]">
        {rehabZoneLinks.map((item) => (
          <div key={item.to}>
            <NavLink to={item.to}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#0368a4] transition-colors font-medium">
              {item.label}
              {item.children && <i className="fas fa-chevron-right text-[8px] text-[#0368a4] ml-auto" />}
            </NavLink>
            {item.children?.map((child) => (
              <NavLink key={child.to} to={child.to}
                className="flex items-center gap-2 pl-8 pr-4 py-2 text-xs text-gray-500 hover:bg-blue-50 hover:text-[#0368a4] transition-colors">
                <i className="fas fa-chevron-right text-[8px] text-[#e67424] shrink-0" />
                {child.label}
              </NavLink>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Header() {
  const { openMobileNav, openModal } = useApp()
  const scrolled = useStickyHeader()

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-gradient-to-r from-[#0c1f35] via-[#0b2d52] to-[#0368a4] shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img src="/assets/img/logo.png" alt="Brinnova" className="h-[70px] w-auto brightness-0 invert" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* About */}
            <div className="group relative">
              <button aria-haspopup="true" className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white hover:text-[#e67424] transition-colors rounded-md hover:bg-white/10">
                About
                <i className="fas fa-chevron-down text-[10px] mt-0.5 transition-transform group-hover:rotate-180" />
              </button>
              <DropdownMenu items={aboutLinks} />
            </div>

            {/* Services */}
            <div className="group relative">
              <button aria-haspopup="true" className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white hover:text-[#e67424] transition-colors rounded-md hover:bg-white/10">
                Services
                <i className="fas fa-chevron-down text-[10px] mt-0.5 transition-transform group-hover:rotate-180" />
              </button>
              <MegaMenu />
            </div>

            {/* Rehab Zones */}
            <div className="group relative">
              <button aria-haspopup="true" className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white hover:text-[#e67424] transition-colors rounded-md hover:bg-white/10">
                Rehab Zones
                <i className="fas fa-chevron-down text-[10px] mt-0.5 transition-transform group-hover:rotate-180" />
              </button>
              <RehabZoneMenu />
            </div>

            {/* Locations */}
            <div className="group relative">
              <button aria-haspopup="true" className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white hover:text-[#e67424] transition-colors rounded-md hover:bg-white/10">
                Locations
                <i className="fas fa-chevron-down text-[10px] mt-0.5 transition-transform group-hover:rotate-180" />
              </button>
              <DropdownMenu items={locationLinks} />
            </div>

            <NavLink to="/blog" className={({ isActive }) =>
              `px-3 py-2 text-sm font-semibold transition-colors rounded-md hover:bg-white/10 ${isActive ? 'text-[#e67424]' : 'text-white hover:text-[#e67424]'}`}>
              Blog
            </NavLink>

            <NavLink to="/contact" className={({ isActive }) =>
              `px-3 py-2 text-sm font-semibold transition-colors rounded-md hover:bg-white/10 ${isActive ? 'text-[#e67424]' : 'text-white hover:text-[#e67424]'}`}>
              Contact
            </NavLink>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={PHONE_HREF}
              className="flex items-center gap-2 text-sm font-bold text-white hover:text-white/80 transition-colors">
              <i className="fas fa-phone-alt" />
              {PHONE}
            </a>
            <a href="/#book"
              className="btn btn-primary py-2.5 px-5 text-xs">
              Book Appointment
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={openMobileNav} aria-label="Open menu"
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-md hover:bg-white/10">
            <span className="w-6 h-0.5 bg-white rounded" />
            <span className="w-6 h-0.5 bg-white rounded" />
            <span className="w-4 h-0.5 bg-white rounded" />
          </button>
        </div>
      </div>
    </header>
  )
}
