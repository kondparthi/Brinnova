import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { PHONE_HREF, PHONE, WHATSAPP, conditionLinks, locationLinks, aboutLinks, rehabZoneLinks } from '../../data/site'

function AccordionItem({ label, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center justify-between w-full px-4 py-3.5 text-sm font-semibold text-gray-800 hover:bg-gray-50">
        {label}
        <i className={`fas fa-chevron-down text-xs text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="bg-gray-50 pb-2">
          {children}
        </div>
      )}
    </div>
  )
}

export default function MobileNav() {
  const { mobileNavOpen, closeMobileNav, openModal } = useApp()

  if (!mobileNavOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={closeMobileNav} />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-[320px] max-w-full bg-white z-50 lg:hidden flex flex-col overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
          <Link to="/" onClick={closeMobileNav}>
            <img src="/assets/img/logo.png" alt="Brinnova" className="h-9 w-auto" />
          </Link>
          <button onClick={closeMobileNav} aria-label="Close menu"
            className="p-2 rounded-md hover:bg-gray-100 text-gray-600">
            <i className="fas fa-times text-lg" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1">
          <AccordionItem label="About">
            {aboutLinks.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMobileNav}
                className="block px-6 py-2.5 text-sm text-gray-600 hover:text-[#0368a4]">
                {item.label}
              </NavLink>
            ))}
          </AccordionItem>

          <AccordionItem label="Services">
            {conditionLinks.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMobileNav}
                className="block px-6 py-2.5 text-sm text-gray-600 hover:text-[#0368a4]">
                {item.label}
              </NavLink>
            ))}
          </AccordionItem>

          <AccordionItem label="Rehab Zones">
            {rehabZoneLinks.map((item) => (
              <div key={item.to}>
                <NavLink to={item.to} onClick={closeMobileNav}
                  className="block px-6 py-2.5 text-sm text-gray-600 hover:text-[#0368a4] font-medium">
                  {item.label}
                </NavLink>
                {item.children?.map((child) => (
                  <NavLink key={child.to} to={child.to} onClick={closeMobileNav}
                    className="flex items-center gap-2 pl-10 pr-4 py-2 text-xs text-gray-500 hover:text-[#0368a4]">
                    <i className="fas fa-chevron-right text-[8px] text-[#e67424] shrink-0" />
                    {child.label}
                  </NavLink>
                ))}
              </div>
            ))}
          </AccordionItem>

          <AccordionItem label="Locations">
            {locationLinks.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMobileNav}
                className="flex items-center gap-2 px-6 py-2.5 text-sm text-gray-600 hover:text-[#0368a4]">
                {item.label}
                {item.badge && (
                  <span className="text-[10px] bg-[#e67424] text-white px-1.5 py-0.5 rounded-full font-bold">{item.badge}</span>
                )}
              </NavLink>
            ))}
          </AccordionItem>

          <NavLink to="/blog" onClick={closeMobileNav}
            className="flex items-center px-4 py-3.5 text-sm font-semibold text-gray-800 border-b border-gray-100 hover:bg-gray-50">
            Blog
          </NavLink>

          <NavLink to="/contact" onClick={closeMobileNav}
            className="flex items-center px-4 py-3.5 text-sm font-semibold text-gray-800 border-b border-gray-100 hover:bg-gray-50">
            Contact
          </NavLink>
        </nav>

        {/* Footer CTA */}
        <div className="p-4 space-y-3 border-t border-gray-100 bg-gray-50">
          <button onClick={() => { closeMobileNav(); openModal() }}
            className="btn btn-primary btn-block">
            <i className="fas fa-calendar-check" /> Book Appointment
          </button>
          <a href={PHONE_HREF}
            className="flex items-center justify-center gap-2 py-3 rounded-lg border border-[#0368a4] text-[#0368a4] font-semibold text-sm hover:bg-blue-50 transition-colors">
            <i className="fas fa-phone-alt" /> {PHONE}
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25d366] text-white font-semibold text-sm hover:bg-[#1aad54] transition-colors">
            <i className="fab fa-whatsapp text-lg" /> WhatsApp Us
          </a>
        </div>
      </div>
    </>
  )
}
