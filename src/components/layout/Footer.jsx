import { Link } from 'react-router-dom'
import { PHONE, EMAIL, socials } from '../../data/site'
import { locations } from '../../data/locations'

const USEFUL_LINKS = [
  { to: '/',               label: 'Home' },
  { to: '/about',          label: 'About Us' },
  { to: '/contact',        label: 'Pricing' },
  { to: '/services',       label: 'Service' },
]

const SERVICES_TEXT =
  'Physiotherapy | Neuro Care & Rehabilitation | Tracheosytomy | Stroke Rehabilitation | Ortho Care & Rehabilitation | Speech Therapy | Post-Operative Rehabilitation | Geriatric Rehabilitation | Spine Clinic | Long Term ICU'

// Social icons order: Instagram, Facebook, YouTube
const SOCIAL_ORDER = ['Instagram', 'Facebook', 'YouTube']

export default function Footer() {
  const year = new Date().getFullYear()
  const orderedSocials = SOCIAL_ORDER.map((label) => socials.find((s) => s.label === label)).filter(Boolean)

  return (
    <footer className="bg-[#1767B4] text-white/80 pb-16 lg:pb-0">

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_1px_1fr] gap-10">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-6">
            <img src="/assets/img/logo.png" alt="Brinnova" className="h-[62px] w-auto max-w-[260px] object-contain brightness-0 invert" />
            <p className="text-sm leading-relaxed text-white/70">
              {SERVICES_TEXT}
            </p>

            <div className="mt-2">
              <p className="text-white font-bold text-lg mb-3">Inquiry</p>
              <p className="text-sm text-white/80 mb-1">Phone: + 9100555511, +91 9100555522</p>
              <p className="text-sm text-white/80">Email:  info@brinnova.in</p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block bg-white/20" />

          {/* Col 2 — Useful Links + Follow us */}
          <div className="flex flex-col gap-10">
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Useful Links</h4>
              <ul className="space-y-3">
                {USEFUL_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-white/75 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-4">Follow us</h4>
              <div className="flex gap-3">
                {orderedSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-[#e67424] hover:bg-[#c45e15] flex items-center justify-center text-white transition-colors"
                  >
                    <i className={`${s.icon} text-sm`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block bg-white/20" />

          {/* Col 3 — Our Branches */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5">Our Branches</h4>
            <div className="space-y-5">

              {/* Hyderabad group */}
              <div>
                <p className="text-white font-bold text-sm mb-2">Hyderabad</p>
                <p className="text-sm text-white/75 leading-relaxed mb-2">
                  <span className="text-white font-semibold">Banjara Hills -</span>{' '}
                  H. No 8-2-686/7/10, Sy.No. 129, 48, Rd Number 12, Banjara Hills, Hyderabad, Telangana 500034.
                </p>
                <p className="text-sm text-white/75 leading-relaxed">
                  <span className="text-white font-semibold">Hitech City</span>{' '}
                  H. No 8-2-686/7/10, Sy.No. 129, 48, Rd Number 12, Banjara Hills, Hyderabad, Telangana 500034.
                </p>
              </div>

              {/* Indore */}
              <div>
                <p className="text-white font-bold text-sm mb-1">Indore</p>
                <p className="text-sm text-white/75 leading-relaxed">
                  H. No 8-2-686/7/10, Sy.No. 129, 48, Rd Number 12, Banjara Hills, Hyderabad, Telangana 500034.
                </p>
              </div>

              {/* Bhubaneswar */}
              <div>
                <p className="text-white font-bold text-sm mb-1">Bhubaneswar</p>
                <p className="text-sm text-white/75 leading-relaxed">
                  2-91/78/RS, White Field Rd, Whitefields, HITEC City, Hyderabad, Telangana 500084
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/60">
          <p>Copyright &copy; {year} Brinnova. All rights reserved</p>
          <p>
            Develop and design by{' '}
            <span className="text-[#e67424] font-semibold">Redmatter</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

