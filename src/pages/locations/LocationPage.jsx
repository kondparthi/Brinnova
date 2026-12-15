import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { locations } from '../../data/locations'
import { useApp } from '../../context/AppContext'
import CTABanner from '../../components/sections/CTABanner'
import Breadcrumb from '../../components/ui/Breadcrumb'
import LeadForm from '../../components/ui/LeadForm'
import ServicesGrid from '../../components/sections/ServicesGrid'
import FAQAccordion from '../../components/ui/FAQAccordion'

const WHY_CHOOSE = [
  { icon: 'fas fa-user-md',        title: 'Expert Specialists',             desc: 'Experienced specialists across all major departments dedicated to your recovery.' },
  { icon: 'fas fa-robot',          title: 'Advanced Treatment',             desc: 'Cutting-edge robotic therapy and advanced rehabilitation technology.' },
  { icon: 'fas fa-clock',          title: '24/7 Dedicated Staff',           desc: 'Round-the-clock medical and nursing staff for uninterrupted care.' },
  { icon: 'fas fa-procedures',     title: 'Fully Equipped Theatres',        desc: '5 modern operation theatres with the latest surgical infrastructure.' },
  { icon: 'fas fa-capsules',       title: 'Pharmacy & Ambulance 24/7',      desc: 'Round-the-clock pharmacy and ambulance services on standby.' },
  { icon: 'fas fa-video',          title: 'Teleconsultation',               desc: 'Emergency and follow-up teleconsultation accessible anytime.' },
  { icon: 'fas fa-hands-helping',  title: 'End-to-End Support',             desc: 'Complete support from admission through discharge and beyond.' },
  { icon: 'fas fa-trophy',         title: '1 Crore+ Patients Treated',      desc: 'A track record of successful recoveries across India.' },
  { icon: 'fas fa-chart-line',     title: 'High Success Rate',              desc: 'Consistently high clinical outcomes backed by measurable results.' },
]

function WhyChooseBrinnova({ locationTitle }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e67424]" />
            Why Choose Brinnova
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
            Why Choose Brinnova in <span className="text-[#0368a4]">{locationTitle}</span>?
          </h2>
        </div>
        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE.map((item) => (
            <div key={item.title} className="flex flex-col items-start gap-3 group">
              <div className="w-14 h-14 rounded-2xl bg-[#fff3e8] flex items-center justify-center group-hover:bg-[#e67424] transition-colors">
                <i className={`${item.icon} text-[#e67424] text-xl group-hover:text-white transition-colors`} />
              </div>
              <h3 className="font-extrabold text-gray-900 text-base">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BestRehab({ locationTitle }) {
  return (
    <section className="py-16 bg-[#EBF4FC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-white px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
            Best Rehabilitation Centre
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-5">
            What Makes Us the Best Rehabilitation Centre in <span className="text-[#0368a4]">{locationTitle}</span>?
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            In {locationTitle}, we offer advanced robotic therapy, personalized recovery programs, and expert multidisciplinary care for faster and safer healing. With experienced specialists, advanced rehabilitation technology, comprehensive rehab therapies, and patient-focused care — we are designed to restore mobility, strength, and independence.
          </p>
        </div>
      </div>
    </section>
  )
}

const LOCATION_REVIEWS = [
  {
    name: 'Ramesh Venkataraman',
    rating: 5,
    date: 'March 2025',
    text: 'My father had a severe stroke and was discharged from Apollo after 10 days. We were completely lost about what to do next. Brinnova took him in, and within 6 weeks he was walking with a frame. The team — doctors, physios, nurses — were extraordinary. Cannot recommend enough.',
  },
  {
    name: 'Priya Subramaniam',
    rating: 5,
    date: 'January 2025',
    text: 'After a complicated spinal surgery, my mother needed round-the-clock nursing and physiotherapy. Brinnova was a blessing — professional, warm, and genuinely invested in her recovery. The facility is spotless and the staff treat patients like family.',
  },
  {
    name: 'Anand Krishnamurthy',
    rating: 5,
    date: 'November 2024',
    text: 'We admitted our grandfather here after a long ICU stay for pneumonia. The transition was seamless and the respiratory therapy team worked wonders. He came home stronger than we dared to hope. The transparency of communication from the doctors also stood out.',
  },
  {
    name: 'Sunita Reddy',
    rating: 5,
    date: 'September 2024',
    text: 'Excellent facility with a truly multi-disciplinary approach. My husband had a knee replacement and was back to full mobility much faster than expected. The physiotherapists were dedicated and the food was surprisingly good for a medical facility!',
  },
  {
    name: 'Deepak Nair',
    rating: 4,
    date: 'August 2024',
    text: 'Very good care overall. The clinical staff is highly competent and the rehab protocols are clearly evidence-based. The only minor suggestion would be slightly more visitor flexibility during evenings. That aside, a genuine 5-star experience for patient care.',
  },
  {
    name: 'Kavitha Rao',
    rating: 5,
    date: 'June 2024',
    text: 'My mother was here for post-operative rehab after a hip fracture surgery. The occupational therapy and physiotherapy teams worked together brilliantly. She returned home fully independent. The NABH accreditation really shows in the quality of every process.',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <i key={n} className={`fas fa-star text-xs ${n <= rating ? 'text-[#FBBC04]' : 'text-gray-200'}`} />
      ))}
    </div>
  )
}

function LocationReviews({ locationTitle }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow">Patient Stories</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] leading-tight">
              What Families Say About {locationTitle}
            </h2>
          </div>
          {/* Aggregate badge */}
          <div className="flex items-center gap-3 bg-[#EBF4FC] rounded-xl px-5 py-3 shrink-0 self-start sm:self-auto">
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#0368a4] leading-none">4.6</p>
              <div className="flex gap-0.5 mt-1 justify-center">
                {[1,2,3,4,5].map(n => (
                  <i key={n} className={`fas fa-star text-[10px] ${n <= 4 ? 'text-[#FBBC04]' : 'text-gray-300'}`} />
                ))}
              </div>
            </div>
            <div className="border-l border-[#0368a4]/20 pl-3">
              <p className="text-sm font-bold text-[#1a2332]">Google Rating</p>
              <p className="text-xs text-gray-500">12,000+ reviews</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCATION_REVIEWS.map((r, i) => (
            <div key={i} data-reveal data-delay={i * 60}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
              {/* Top row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0368a4] flex items-center justify-center text-white font-extrabold text-sm shrink-0">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#1a2332] text-sm leading-tight">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.date}</p>
                  </div>
                </div>
                <img src="https://www.gstatic.com/images/branding/product/1x/googleg_16dp.png" alt="Google" className="w-4 h-4 mt-1 shrink-0" />
              </div>
              <StarRating rating={r.rating} />
              <p className="text-sm text-gray-600 leading-relaxed flex-1">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function NearbyAreas({ loc }) {
  if (!loc.nearbyAreas?.length) return null
  return (
    <section className="py-12 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-6">
          <span className="eyebrow">Serving Your Neighbourhood</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2332] leading-snug">
            Nearby Areas Covered by {loc.fullTitle}, {loc.city}
          </h2>
          <p className="mt-2 text-gray-500 text-sm max-w-2xl">
            By making quality care convenient and hassle-free for families across the region, we ensure quick access for patients, even in fast-growing, well-connected suburbs. {loc.fullTitle} is easily accessible from all nearby major areas.
          </p>
        </div>

        {/* Area chips */}
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {loc.nearbyAreas.map(({ area, dist }) => (
            <div key={area}
              className="min-w-0 flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm hover:border-[#0368a4]/40 hover:bg-[#EBF4FC] transition-colors">
              <i className="fas fa-map-marker-alt text-[#e67424] text-xs shrink-0" />
              <span className="font-semibold text-[#1a2332] min-w-0 truncate">{area}</span>
              <span className="text-gray-400 text-xs ml-auto whitespace-nowrap">{dist}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowToReach({ loc }) {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed&z=15`
  return (
    <section className="py-0">
      {/* Blue header bar */}
      <div className="bg-[#1767B4] px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-white font-extrabold text-lg">
            How to Reach {loc.fullTitle}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-0">
        <div className="flex flex-col lg:flex-row overflow-hidden border border-gray-200 rounded-b-2xl shadow-sm">
          {/* Left — info card */}
          <div className="lg:w-[300px] shrink-0 bg-white p-7 flex flex-col gap-5">
            <h3 className="text-lg font-extrabold text-gray-900">{loc.title}</h3>

            <div className="flex items-start gap-3">
              <i className="fas fa-map-marker-alt text-[#0368a4] mt-0.5 w-4 shrink-0" />
              <p className="text-gray-600 text-sm leading-snug">{loc.address}</p>
            </div>

            {loc.phone && (
              <div className="flex items-center gap-3">
                <i className="fas fa-phone-alt text-[#0368a4] w-4 shrink-0" />
                <a href={`tel:${loc.phone.replace(/\s/g,'')}`} className="text-gray-600 text-sm hover:text-[#0368a4] transition-colors">{loc.phone}</a>
              </div>
            )}

            {loc.hours && (
              <div className="flex items-center gap-3">
                <i className="fas fa-clock text-[#0368a4] w-4 shrink-0" />
                <p className="text-gray-600 text-sm">{loc.hours}</p>
              </div>
            )}

            {loc.googleMaps && (
              <a
                href={loc.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 bg-[#e67424] hover:bg-[#c45e15] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors w-fit"
              >
                <i className="fas fa-map-marker-alt" /> Get Directions
              </a>
            )}
          </div>

          {/* Right — map embed */}
          <div className="flex-1 min-h-[280px] lg:min-h-0">
            <iframe
              title={`Map - ${loc.fullTitle}`}
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ minHeight: '280px', border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

const FACILITIES = [
  { label: 'NABH Accredited',                icon: 'fas fa-certificate',    img: '/assets/img/gallery-1.jpg' },
  { label: 'Insurances Accepted',            icon: 'fas fa-shield-alt',     img: '/assets/img/gallery-2.jpg' },
  { label: '5 Modern Operation Theatres',    icon: 'fas fa-procedures',     img: '/assets/img/gallery-3.jpg' },
  { label: '31-Bed Advanced ICU',            icon: 'fas fa-heartbeat',      img: '/assets/img/gallery-4.jpg' },
  { label: '10-Bed Emergency Room',          icon: 'fas fa-ambulance',      img: '/assets/img/gallery-5.jpg' },
  { label: '24/7 Pharmacy',                  icon: 'fas fa-capsules',       img: '/assets/img/gallery-6.jpg' },
  { label: 'Special Care with Nutrition Diet', icon: 'fas fa-apple-alt',   img: '/assets/img/gallery-7.jpg' },
  { label: '24/7 Ambulance Services',        icon: 'fas fa-truck-medical',  img: '/assets/img/gallery-8.jpg' },
]

function KeyFacilities({ locationTitle }) {
  const [active, setActive] = useState(0)
  return (
    <section className="py-16 bg-[#EBF4FC]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Key Facilities at <span className="text-[#0368a4]">{locationTitle}</span>
        </h2>
        <p className="text-gray-500 text-sm mb-10">Click on any facility to learn more.</p>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left — selectable list */}
          <div className="lg:w-[420px] shrink-0 flex flex-col gap-2">
            {FACILITIES.map((f, i) => (
              <button
                key={f.label}
                onClick={() => setActive(i)}
                className={`flex items-center gap-4 w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 ${
                  active === i
                    ? 'border-[#e67424] bg-white shadow-md'
                    : 'border-transparent bg-white/60 hover:bg-white hover:border-gray-200'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  active === i ? 'bg-[#e67424]' : 'bg-[#0368a4]/10'
                }`}>
                  <i className={`${f.icon} text-sm ${active === i ? 'text-white' : 'text-[#0368a4]'}`} />
                </div>
                <span className={`font-semibold text-sm ${active === i ? 'text-gray-900' : 'text-gray-600'}`}>
                  {f.label}
                </span>
                {active === i && (
                  <i className="fas fa-chevron-right text-[#e67424] text-xs ml-auto" />
                )}
              </button>
            ))}
          </div>

          {/* Right — image panel */}
          <div className="flex-1 rounded-2xl overflow-hidden shadow-xl min-h-[340px] lg:min-h-0">
            <img
              key={active}
              src={FACILITIES[active].img}
              alt={FACILITIES[active].label}
              className="w-full h-full object-cover"
              style={{ minHeight: '340px' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function LocationPage() {
  const { slug } = useParams()
  const { openModal } = useApp()
  const loc = locations.find((l) => l.slug === slug)

  if (!loc) return <Navigate to="/404" replace />

  const isOpen = loc.status === 'open'

  return (
    <>
      <Helmet>
        <title>{loc.metaTitle}</title>
        <meta name="description" content={loc.metaDesc} />
        <link rel="canonical" href={`https://www.brinnovacare.com/locations/${loc.slug}`} />
        <meta property="og:title" content={loc.metaTitle} />
        <meta property="og:description" content={loc.metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://www.brinnovacare.com/locations/${loc.slug}`} />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={loc.metaTitle} />
        <meta name="twitter:description" content={loc.metaDesc} />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        {loc.status === 'open' && (
          <script type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            "name": loc.fullTitle,
            "description": loc.metaDesc,
            "url": `https://www.brinnovacare.com/locations/${loc.slug}`,
            "telephone": loc.phone,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": loc.address,
              "addressLocality": loc.city,
              "addressRegion": loc.state,
              "addressCountry": "IN"
            },
            "openingHours": "Mo-Su 00:00-24:00",
            "parentOrganization": {
              "@type": "MedicalOrganization",
              "name": "Brinnova",
              "url": "https://www.brinnovacare.com"
            }
          })}</script>
        )}
      </Helmet>

      {/* Hero */}
      <section className="relative pt-[96px] pb-16 overflow-hidden bg-[#024f7e] min-h-[560px]"
        style={isOpen && loc.img ? { backgroundImage: `url(${loc.img})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
        {isOpen && loc.img && <div className="absolute inset-0 bg-gradient-to-br from-[#0368a4]/90 to-[#024f7e]/85" />}
        {!(isOpen && loc.img) && <div className="absolute inset-0 bg-gradient-to-br from-[#0368a4] to-[#024f7e]" />}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumb crumbs={[{ label: 'Locations' }, { label: loc.fullTitle }]} />

          <div className="mt-6 flex flex-col lg:flex-row lg:items-start gap-10">
            {/* Left — content */}
            <div className="flex-1">
              <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full mb-4 ${isOpen ? 'bg-green-500 text-white' : 'bg-[#e67424] text-white'}`}>
                {isOpen ? '● Open 24×7' : 'Coming Soon'}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-3">
                {loc.heroTitle || loc.fullTitle}
              </h1>
              {loc.heroSubtitle && (
                <p className="text-xl text-blue-100 font-semibold mb-2">{loc.heroSubtitle}</p>
              )}
              <p className="text-lg text-blue-100 mb-8">{loc.state}</p>

              {/* Trust badges */}
              {isOpen && (
                <div className="flex flex-wrap gap-3 mt-2">
                  {/* Google Reviews */}
                  <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                    <i className="fab fa-google text-white text-lg" />
                    <div>
                      <div className="flex items-center gap-0.5">
                        {[1,2,3,4,5].map(s => <i key={s} className="fas fa-star text-yellow-400 text-[11px]" />)}
                      </div>
                      <p className="text-white text-[11px] font-semibold leading-tight">Google Reviews</p>
                    </div>
                  </div>
                  {/* NABH Certified */}
                  <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                    <i className="fas fa-certificate text-yellow-400 text-lg" />
                    <div>
                      <p className="text-white text-xs font-bold leading-tight">NABH Certified</p>
                      <p className="text-blue-200 text-[11px] leading-tight">Quality Assured</p>
                    </div>
                  </div>
                  {/* Multi-Disciplinary Team */}
                  <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                    <i className="fas fa-user-md text-white text-lg" />
                    <div>
                      <p className="text-white text-xs font-bold leading-tight">Multi-Disciplinary</p>
                      <p className="text-blue-200 text-[11px] leading-tight">Expert Team</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Info row — address, phone, hours */}
              {isOpen && (
                <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-6">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#e67424] flex items-center justify-center shrink-0">
                      <i className="fas fa-map-marker-alt text-white text-sm" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-[11px] font-semibold uppercase tracking-wide">Address</p>
                      <p className="text-white text-sm leading-snug max-w-[220px]">{loc.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#e67424] flex items-center justify-center shrink-0">
                      <i className="fas fa-phone-alt text-white text-sm" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-[11px] font-semibold uppercase tracking-wide">Phone</p>
                      <a href={`tel:${loc.phone?.replace(/\s/g,'')}`} className="text-white text-sm hover:text-yellow-300 transition-colors">{loc.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#e67424] flex items-center justify-center shrink-0">
                      <i className="fas fa-clock text-white text-sm" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-[11px] font-semibold uppercase tracking-wide">Hours</p>
                      <p className="text-white text-sm">{loc.hours}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Get Directions */}
              {isOpen && loc.googleMaps && (
                <div className="mt-6">
                  <a href={loc.googleMaps} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-lg transition-colors text-sm">
                    <i className="fas fa-map-marker-alt" /> Get Directions
                  </a>
                </div>
              )}
            </div>

            {/* Right — appointment form */}
            {isOpen && (
              <div className="w-full lg:w-[420px] shrink-0">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-[#0368a4] to-[#024f7e] px-6 py-4">
                    <h3 className="text-white font-bold">Book at {loc.title}</h3>
                    <p className="text-blue-100 text-xs mt-1">We'll call you back in 30 minutes</p>
                  </div>
                  <div className="p-6">
                    <LeadForm serviceDefault={`${loc.fullTitle} enquiry`} compact />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {isOpen ? (
        <>
          {/* Services intro */}
          <section className="pt-14 pb-0 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                Services We Offer at <span className="text-[#0368a4]">{loc.title}</span>
              </h2>
              <p className="text-gray-500 text-base leading-relaxed max-w-3xl">
                {loc.specialtiesIntro || 'Our rehabilitation center offers specialized care including neurological recovery, post-ICU care, orthopedic, cardiac, oncology, and spine rehabilitation. Services include physiotherapy, robotic rehab, gait training, electrotherapy, occupational and speech therapy, along with long-term ICU and medically monitored rehab beds.'}
              </p>
              {loc.specialties?.length > 0 && (
                <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {loc.specialties.map((s) => (
                    <div key={s} className="flex items-center gap-2 bg-[#f8fafc] rounded-lg px-4 py-2.5 text-sm border border-gray-100">
                      <i className="fas fa-check-circle text-[#0368a4] shrink-0 text-xs" />
                      <span className="text-gray-700 font-medium">{s}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Services grid */}
          <ServicesGrid />

          {/* Key Facilities */}
          <KeyFacilities locationTitle={loc.title} />

          {/* Best Rehab */}
          <BestRehab locationTitle={loc.title} />

          {/* Why Choose Brinnova */}
          <WhyChooseBrinnova locationTitle={loc.title} />

          {/* Patient Reviews */}
          <LocationReviews locationTitle={loc.title} />

          {/* How to Reach */}
          <HowToReach loc={loc} />

          {/* Nearby Areas */}
          <NearbyAreas loc={loc} />

          {/* Location FAQs */}
          {loc.locationFaqs?.length > 0 && (
            <section className="py-14 bg-white">
              <div className="max-w-3xl mx-auto px-6">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2332] mb-8 text-center">
                  Frequently Asked Questions
                </h2>
                <FAQAccordion faqs={loc.locationFaqs.map(f => ({ q: f.q, a: f.a }))} />
              </div>
            </section>
          )}
        </>
      ) : (
        /* Coming soon page */
        <section className="py-5 bg-white">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="w-24 h-24 rounded-full bg-[#e8f4fc] flex items-center justify-center mx-auto mb-8">
              <i className="fas fa-map-marker-alt text-[#0368a4] text-4xl" />
            </div>
            <h2 className="text-3xl font-extrabold text-[#1a2332] mb-4">Coming Soon to {loc.city}!</h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Brinnova is expanding to {loc.city}, {loc.state}. Register your interest below and be the first to know when we open.
            </p>
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 max-w-md mx-auto">
              <LeadForm serviceDefault={`${loc.city} - Interested in upcoming centre`} />
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  )
}
