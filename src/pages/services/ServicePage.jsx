import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { services } from '../../data/services'
import { conditionLinks, rehabZoneLinks, PHONE_HREF, PHONE } from '../../data/site'
import { useApp } from '../../context/AppContext'
import FAQAccordion from '../../components/ui/FAQAccordion'
import Breadcrumb from '../../components/ui/Breadcrumb'

function slugsFromLinks(links) {
  return links.flatMap((item) => [
    item.to.split('/').pop(),
    ...(item.children?.map((child) => child.to.split('/').pop()) || []),
  ])
}

const serviceSlugs = slugsFromLinks(conditionLinks)
const rehabZoneSlugs = slugsFromLinks(rehabZoneLinks)

const SECTION_CONFIG = {
  services: {
    label: 'Services',
    basePath: '/services',
    canonicalBase: 'services',
    allowedSlugs: serviceSlugs,
    overviewPath: '/#services',
  },
  'rehab-zones': {
    label: 'Rehab Zones',
    basePath: '/rehab-zones',
    canonicalBase: 'rehab-zones',
    allowedSlugs: rehabZoneSlugs,
    overviewPath: '/#rehab-zones',
  },
}

function getPathForService(svc) {
  const basePath = rehabZoneSlugs.includes(svc.slug) && !serviceSlugs.includes(svc.slug) ? '/rehab-zones' : '/services'
  return `${basePath}/${svc.slug}`
}

function ConsultationForm({ service }) {
  const [form, setForm] = useState({ name: '', phone: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const phone = form.phone.replace(/\s/g, '')
    if (form.name.trim().length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
      setError('Please enter a valid name and 10-digit mobile number.')
      return
    }

    setStatus('submitting')
    setError('')

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name.trim(), phone, service }),
      })

      if (!res.ok) throw new Error('Submission failed')

      setStatus('sent')
      setForm({ name: '', phone: '' })
    } catch {
      setStatus('idle')
      setError('We could not submit the request. Please call us directly.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-5 md:p-6 text-center">
      <h2 className="text-xl font-extrabold text-[#0368a4] mb-1">Schedule a Consultation</h2>
      <p className="text-xs text-gray-500 mb-5 max-w-xs mx-auto">Take the first step toward recovery. Let our care experts guide you.</p>

      {status === 'sent' ? (
        <div className="rounded-lg bg-[#e8f4fc] border border-[#c8dff0] px-4 py-5">
          <i className="fas fa-check-circle text-[#0368a4] text-2xl mb-2" />
          <p className="text-sm font-bold text-gray-800">Thank you. Our team will call you shortly.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name"
            maxLength={60}
            className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0368a4] focus:ring-2 focus:ring-blue-100"
          />
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Mobile Number"
            type="tel"
            maxLength={15}
            className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0368a4] focus:ring-2 focus:ring-blue-100"
          />
          {error && <p className="text-xs text-red-500 text-left">{error}</p>}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full rounded-md bg-[#f47b45] hover:bg-[#e67424] text-white text-sm font-extrabold py-3 transition-colors disabled:opacity-70"
          >
            {status === 'submitting' ? 'Sending...' : 'Request an Appointment'}
          </button>
        </div>
      )}
    </form>
  )
}

function CheckList({ items, icon = 'fas fa-check-circle' }) {
  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-2 text-sm text-gray-700">
          <i className={`${icon} text-[#0368a4] text-xs mt-1 shrink-0`} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  )
}

function MediaBox({ svc }) {
  return (
    <div className="min-h-[280px] bg-gray-200 rounded-sm overflow-hidden flex items-center justify-center">
      {svc.img ? (
        <img src={svc.img} alt={svc.title} className="w-full h-full min-h-[280px] object-cover" />
      ) : (
        <i className={`${svc.icon} text-6xl text-gray-500`} />
      )}
    </div>
  )
}

function FeatureCards({ title, accent, items }) {
  if (!items?.length) return null

  return (
    <section className="py-8 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-base font-extrabold text-[#1a2332] mb-4">
          {title} <span className="text-[#e67424]">{accent}</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.slice(0, 4).map((item) => (
            <div key={item.title || item} className="bg-white border border-gray-200 rounded-md overflow-hidden shadow-sm">
              <div className="h-28 bg-[#eaf3f8] flex items-center justify-center">
                {item.icon ? (
                  <i className={`${item.icon} text-4xl text-[#0368a4]`} />
                ) : (
                  <i className="fas fa-notes-medical text-4xl text-[#0368a4]" />
                )}
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-gray-900 mb-1">{item.title || item}</h3>
                {item.desc && <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ServicePage({ section = 'services' }) {
  const { slug } = useParams()
  const { openModal } = useApp()
  const config = SECTION_CONFIG[section] || SECTION_CONFIG.services
  const svc = services.find((s) => s.slug === slug && config.allowedSlugs.includes(s.slug))

  if (!svc) return <Navigate to="/404" replace />

  const related = services.filter((s) => s.slug !== slug && s.category === svc.category).slice(0, 4)
  const pageUrl = `https://www.brinnovacare.com/${config.canonicalBase}/${svc.slug}`
  const benefitItems = svc.benefitsList?.length ? svc.benefitsList : svc.conditions || []
  const equipmentItems = svc.facilitiesPoints?.map((title) => ({ title })) || []
  const heroPoints = [
    'Expert multidisciplinary team',
    'Personalised rehabilitation services',
    'Advanced therapy infrastructure',
    'Family-centred care and training',
  ]

  return (
    <>
      <Helmet>
        <title>{svc.metaTitle}</title>
        <meta name="description" content={svc.metaDesc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={svc.metaTitle} />
        <meta property="og:description" content={svc.metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={svc.metaTitle} />
        <meta name="twitter:description" content={svc.metaDesc} />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalTherapy",
          "name": svc.title,
          "description": svc.metaDesc,
          "url": pageUrl,
          "provider": {
            "@type": "MedicalOrganization",
            "name": "Brinnova",
            "url": "https://www.brinnovacare.com"
          }
        })}</script>
      </Helmet>

      <section
        className="relative pt-[96px] bg-[#073f73] overflow-hidden"
        style={svc.img ? { backgroundImage: `url(${svc.img})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#06325f]/95 via-[#075f9c]/85 to-[#06325f]/65" />
        <div className="relative max-w-7xl mx-auto px-6 pb-8">
          <Breadcrumb crumbs={[{ label: config.label, to: config.overviewPath }, { label: svc.title }]} />
          <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start mt-5">
            <div className="text-white max-w-3xl">
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">{svc.title}</h1>
              <p className="text-sm md:text-base text-blue-100 font-semibold mb-3">{svc.tagline}</p>
              <p className="text-sm md:text-base text-blue-50/90 leading-relaxed max-w-2xl mb-6">{svc.heroDesc}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {heroPoints.map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm text-blue-50">
                    <span className="w-5 h-5 rounded-full border border-[#e67424] flex items-center justify-center shrink-0">
                      <i className="fas fa-check text-[9px] text-[#e67424]" />
                    </span>
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <ConsultationForm service={svc.title} />
          </div>
        </div>
        <div className="relative bg-[#075fa5] py-4">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ['200+', 'Dedicated Inpatient Rehabilitation Beds'],
              ['1:6', 'Client-to-Staff Ratio'],
              ['360,000+', 'Therapy Hours Delivered'],
              ['3 Hours', 'Average Therapy Hours Per Patient, Per Day'],
            ].map(([value, label]) => (
              <div key={label} className="min-h-[116px] bg-white rounded-lg p-4 text-center shadow-sm flex flex-col items-center justify-center">
                <p className="text-2xl md:text-3xl font-extrabold text-[#0368a4] leading-none whitespace-nowrap">{value}</p>
                <p className="max-w-[12rem] text-[11px] sm:text-xs text-gray-600 font-semibold mt-2 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-gray-100 p-7 md:p-9 flex flex-col justify-center">
            <h2 className="text-2xl font-extrabold text-gray-950 mb-3">What is {svc.title}?</h2>
            {svc.intro?.map((para, i) => (
              <p key={i} className="text-base text-gray-900 leading-relaxed mb-4 last:mb-0">{para}</p>
            ))}
          </div>
          <MediaBox svc={svc} />
        </div>
      </section>

      {(benefitItems.length > 0 || svc.servicesOffered?.length > 0) && (
        <section className="py-10 bg-[#f7f9fc]">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
            {benefitItems.length > 0 && (
              <div>
                <h2 className="text-base font-extrabold text-gray-950 mb-4">Who Can Benefit from {svc.shortTitle}?</h2>
                <CheckList items={benefitItems} />
              </div>
            )}
            {svc.servicesOffered?.length > 0 && (
              <div>
                <h2 className="text-base font-extrabold text-gray-950 mb-4">Services Offered</h2>
                <CheckList items={svc.servicesOffered} icon="fas fa-chevron-right" />
              </div>
            )}
          </div>
        </section>
      )}

      <FeatureCards title={`a. ${svc.shortTitle}`} accent="Therapies" items={svc.highlights} />

      {svc.symptoms?.length > 0 && (
        <section className="py-10 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="bg-[#e8f4fc] px-6 py-8">
              <h2 className="text-2xl font-extrabold text-[#0368a4] mb-3">Symptoms</h2>
              <p className="text-sm text-[#024f7e] mb-6">We specialise in the management of symptoms caused by these conditions including the following.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {svc.symptoms.map((item) => (
                  <div key={item} className="bg-[#0368a4] text-white rounded-md px-4 py-3 text-xs font-bold text-center leading-snug">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <FeatureCards title={`b. ${svc.shortTitle}`} accent="Equipment" items={equipmentItems} />

      {(svc.goals?.length > 0 || svc.img) && (
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-extrabold text-[#0368a4] mb-4">
              How {svc.title} can help people with various conditions?
            </h2>
            <p className="text-sm text-[#0368a4] leading-relaxed mb-8 max-w-4xl">
              The primary aim of {svc.shortTitle} is to help patients regain functions and achieve a level of independence with guided medical and therapeutic measures.
            </p>
            <div className="grid lg:grid-cols-[1fr_420px] gap-10 items-center">
              {svc.goals?.length > 0 && (
                <div>
                  <h3 className="text-xl font-extrabold text-[#0368a4] mb-4">This includes:</h3>
                  <CheckList items={svc.goals} />
                </div>
              )}
              <MediaBox svc={svc} />
            </div>
          </div>
        </section>
      )}

      {svc.whyChoose?.length > 0 && (
        <section className="py-12 bg-[#f7f9fc]">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#0368a4] mb-2">Why Choose Brinnova?</h2>
            <p className="text-sm text-gray-500 max-w-3xl mx-auto mb-8">Our programs combine clinical expertise, modern equipment, and coordinated care to support safer recovery.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              {svc.whyChoose.map((item, i) => (
                <div key={item} className="bg-white rounded-md border border-gray-200 p-5 shadow-sm text-center">
                  <div className="w-9 h-9 rounded-full bg-[#e8f4fc] flex items-center justify-center mx-auto mb-3">
                    <i className={`${['fas fa-user-md', 'fas fa-cogs', 'fas fa-hospital', 'fas fa-heartbeat', 'fas fa-star', 'fas fa-heart'][i % 6]} text-[#0368a4] text-sm`} />
                  </div>
                  <p className="text-sm font-semibold text-gray-700 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#075fa5] px-6 py-8 text-center">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Still have questions? Speak with our experts now!</h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 bg-white text-[#0368a4] px-5 py-2.5 rounded-md text-sm font-bold">
                <i className="fas fa-phone-alt" /> {PHONE}
              </a>
              <button
                onClick={() => openModal(svc.title)}
                className="inline-flex items-center gap-2 bg-[#f47b45] text-white px-5 py-2.5 rounded-md text-sm font-bold hover:bg-[#e67424] transition-colors"
              >
                <i className="fas fa-calendar-check" /> Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {svc.faqs?.length > 0 && (
        <section className="py-10 bg-[#f7f9fc]">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-extrabold text-gray-950 mb-5">Frequently Asked Questions</h2>
            <FAQAccordion faqs={svc.faqs} className="rounded-none border-gray-200" />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="py-10 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-xl font-extrabold text-gray-950 mb-5">Related Care Programs</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((r) => (
                <Link key={r.slug} to={getPathForService(r)}
                  className="group border border-gray-200 rounded-md p-5 bg-white hover:bg-[#f7fbff] hover:border-[#0368a4]/30 transition-colors">
                  <i className={`${r.icon} text-[#0368a4] text-xl mb-3`} />
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#0368a4] mb-2">{r.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{r.cardDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
