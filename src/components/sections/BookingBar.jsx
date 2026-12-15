import { useState } from 'react'
import { PHONE_HREF, WHATSAPP } from '../../data/site'

const TABS = [
  { id: 'book',    label: 'Book an Appointment' },
  { id: 'visit',   label: 'Visit the Centre' },
  { id: 'callback',label: 'Request a Call Back' },
]

const SERVICES = [
  'Neurological Rehabilitation',
  'Post-ICU Discharge Rehabilitation',
  'Respiratory & Critical Illness Rehabilitation',
  'Orthopaedic Rehabilitation',
  'Cardiac Rehabilitation',
  'Oncology Rehabilitation',
  'Geriatric Mobility and Balance Support',
  'Palliative Rehabilitation & Chronic Condition',
  'Post Surgical Rehabilitation',
  'Spine Rehabilitation',
  'Physiotherapy',
  'Robotic Rehabilitation',
  'Exercise & Gait Training',
  'Occupational Therapy',
  'Speech & Swallow Therapy',
  'Electrotherapy',
  'Long-Term ICU & Medically Monitored Rehab Beds',
]

function BookForm() {
  const [form, setForm] = useState({ name: '', mobile: '', service: '', date: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.mobile) return
    setSubmitting(true)
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, phone: form.mobile, service: form.service, date: form.date }),
      })
    } catch (_) { /* silent — still show success to user */ }
    setSubmitting(false)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', mobile: '', service: '', date: '' })
  }

  if (submitted) {
    return (
      <div className="flex items-center justify-center gap-3 py-4 text-white font-semibold">
        <i className="fas fa-check-circle text-2xl text-green-300" />
        Thank you! Our team will call you within 30 minutes.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row flex-wrap gap-3 items-stretch sm:items-center">
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        placeholder="Full Name"
        className="w-full min-w-0 sm:flex-1 sm:min-w-[140px] px-4 py-3 rounded-lg bg-white border border-white/80 text-gray-800 placeholder-gray-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0368a4]"
      />
      <input
        name="mobile"
        value={form.mobile}
        onChange={handleChange}
        required
        placeholder="Mobile Number"
        type="tel"
        maxLength={15}
        className="w-full min-w-0 sm:flex-1 sm:min-w-[140px] px-4 py-3 rounded-lg bg-white border border-white/80 text-gray-800 placeholder-gray-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0368a4]"
      />
      <select
        name="service"
        value={form.service}
        onChange={handleChange}
        className="w-full min-w-0 sm:flex-1 sm:min-w-[180px] px-4 py-3 rounded-lg bg-white border border-white/80 text-gray-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0368a4] appearance-none cursor-pointer"
        style={{ colorScheme: 'light' }}
      >
        <option value="" className="text-gray-800 bg-white">Select Service</option>
        {SERVICES.map((s) => (
          <option key={s} value={s} className="text-gray-800 bg-white">{s}</option>
        ))}
      </select>
      <input
        name="date"
        value={form.date}
        onChange={handleChange}
        type="date"
        className="block w-full max-w-[calc(100vw-3rem)] min-w-0 box-border sm:flex-1 sm:min-w-[150px] sm:max-w-none px-4 py-3 rounded-lg bg-white border border-white/80 text-gray-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0368a4]"
        style={{ colorScheme: 'light', WebkitAppearance: 'none', appearance: 'none' }}
      />
      <button type="submit"
        disabled={submitting}
        className="px-8 py-3 bg-[#0368a4] text-white font-extrabold rounded-lg hover:bg-[#024f7e] transition-colors text-sm shrink-0 shadow-md disabled:opacity-60">
        {submitting ? 'Sending…' : 'Book Now'}
      </button>
    </form>
  )
}

function VisitContent() {
  const centres = [
    {
      title: 'HITEC City, Hyderabad',
      address: '2-91/78/RS, White Field Rd, Whitefields, HITEC City',
      map: 'https://maps.google.com/?q=Brinnova+HITEC+City+Hyderabad',
    },
    {
      title: 'Banjara Hills, Hyderabad',
      address: 'H. No 8-2-686/7/10, Rd Number 12, Banjara Hills',
      map: 'https://maps.google.com/?q=Brinnova+Banjara+Hills+Hyderabad',
    },
    {
      title: 'Indore, Madhya Pradesh',
      address: 'Coming soon',
      map: 'https://maps.google.com/?q=Indore+Madhya+Pradesh',
    },
    {
      title: 'Bhubaneswar, Odisha',
      address: 'Coming soon',
      map: 'https://maps.google.com/?q=Bhubaneswar+Odisha',
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_auto] items-start lg:items-center py-1">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {centres.map((centre) => (
          <a
            key={centre.title}
            href={centre.map}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-white rounded-lg p-2 hover:bg-white/10 transition-colors"
          >
            <i className="fas fa-map-marker-alt text-white/80 mt-1 text-lg" />
            <div>
              <p className="font-bold text-sm mb-0.5">{centre.title}</p>
              <p className="text-white/70 text-xs">{centre.address}</p>
            </div>
          </a>
        ))}
      </div>
      <a href="https://maps.google.com/?q=Brinnova+HITEC+City+Hyderabad" target="_blank" rel="noopener noreferrer"
        className="px-6 py-3 bg-white text-[#0368a4] font-extrabold rounded-lg hover:bg-blue-50 transition-colors text-sm shrink-0 text-center">
        <i className="fas fa-map-marker-alt mr-2" />Get Directions
      </a>
    </div>
  )
}

function CallbackContent() {
  const [mobile, setMobile] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSend = async () => {
    if (!mobile) return
    setSending(true)
    try {
      await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile }),
      })
    } catch (_) { /* silent */ }
    setSending(false)
    setSent(true)
  }
  if (sent) {
    return (
      <div className="flex items-center gap-3 py-2 text-white font-semibold">
        <i className="fas fa-check-circle text-2xl text-green-300" />
        We'll call you back shortly!
      </div>
    )
  }
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
      <p className="text-white/80 text-sm">Leave your number and we'll call you within 30 minutes.</p>
      <input
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        placeholder="Your Mobile Number"
        type="tel"
        maxLength={15}
        className="flex-1 max-w-xs px-4 py-3 rounded-lg bg-white border border-white/80 text-gray-800 placeholder-gray-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0368a4]"
      />
      <button
        onClick={handleSend}
        disabled={sending}
        className="px-8 py-3 bg-[#0368a4] text-white font-extrabold rounded-lg hover:bg-[#024f7e] transition-colors text-sm shrink-0 disabled:opacity-60">
        {sending ? 'Sending…' : 'Call Me Back'}
      </button>
    </div>
  )
}

function ConsultContent() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center py-1">
      <p className="text-white/80 text-sm max-w-md">Get a free consultation with our specialists. Reach us via WhatsApp or phone — no obligation, no fees.</p>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 bg-[#25d366] hover:bg-[#1aad54] text-white font-bold rounded-lg text-sm shrink-0 transition-colors">
        <i className="fab fa-whatsapp text-lg" /> WhatsApp Us
      </a>
      <a href={PHONE_HREF}
        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0368a4] font-bold rounded-lg text-sm shrink-0 hover:bg-blue-50 transition-colors">
        <i className="fas fa-phone-alt" /> Call Now
      </a>
    </div>
  )
}

const TAB_CONTENT = {
  book:     <BookForm />,
  visit:    <VisitContent />,
  callback: <CallbackContent />,
  consult:  <ConsultContent />,
}

export default function BookingBar() {
  const [active, setActive] = useState('book')

  return (
    <section id="book" className="bg-[#0368a4]">
      {/* Tab row */}
      <div className="max-w-7xl mx-auto px-0 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`min-w-0 px-5 py-4 text-sm font-bold tracking-wide uppercase transition-colors whitespace-normal sm:whitespace-nowrap border-b-4
                ${active === tab.id
                  ? 'bg-[#024f7e] text-white border-white'
                  : 'bg-[#e67424] text-white/90 border-transparent hover:bg-[#c45e15]'
                }`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Form row */}
      <div className="bg-[#e67424]">
        <div className="max-w-7xl mx-auto px-6 py-5">
          {TAB_CONTENT[active]}
        </div>
      </div>
    </section>
  )
}
