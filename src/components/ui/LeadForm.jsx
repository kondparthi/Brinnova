import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { PHONE_HREF, PHONE } from '../../data/site'

const CENTRES = ['HITEC City, Hyderabad', 'Banjara Hills, Hyderabad', 'Indore (Coming Soon)', 'Bhubaneswar (Coming Soon)']

export default function LeadForm({ serviceDefault = '', compact = false, onSuccess }) {
  const { openModal } = useApp()
  const [form, setForm] = useState({ name: '', phone: '', centre: '', service: serviceDefault, message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your name (min 2 chars)'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number'
    if (!form.centre) e.centre = 'Please select a centre'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSubmitting(true)

    // Google Analytics event
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'lead_form_submit', { event_category: 'Lead', event_label: form.service || 'General' })
    }

    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, phone: form.phone, service: form.service, centre: form.centre, message: form.message }),
      })
    } catch (_) { /* silent — still show success */ }

    setSubmitting(false)
    setSubmitted(true)
    onSuccess?.()
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-lg font-bold text-gray-800 mb-1">Thank you, {form.name}!</h3>
        <p className="text-sm text-gray-600">Our team will call you back within 30 minutes.</p>
        <a href={PHONE_HREF} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0368a4] hover:underline">
          <i className="fas fa-phone-alt" /> Call us now: {PHONE}
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g. Ravi Kumar"
          maxLength={60}
          aria-invalid={!!errors.name}
          className={`w-full px-4 py-3 border rounded-lg text-sm outline-none transition-all focus:ring-2 ${errors.name ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#0368a4] focus:ring-blue-100'}`}
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile Number *</label>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="10-digit mobile number"
          maxLength={15}
          aria-invalid={!!errors.phone}
          className={`w-full px-4 py-3 border rounded-lg text-sm outline-none transition-all focus:ring-2 ${errors.phone ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#0368a4] focus:ring-blue-100'}`}
        />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
      </div>

      {/* Centre */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Centre *</label>
        <select
          value={form.centre}
          onChange={(e) => setForm({ ...form, centre: e.target.value })}
          aria-invalid={!!errors.centre}
          className={`w-full px-4 py-3 border rounded-lg text-sm outline-none transition-all focus:ring-2 ${errors.centre ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#0368a4] focus:ring-blue-100'}`}>
          <option value="">Select centre…</option>
          {CENTRES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.centre && <p className="text-xs text-red-500 mt-1">{errors.centre}</p>}
      </div>

      {/* Service (optional) */}
      {!compact && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Service Needed <span className="font-normal text-gray-400">(optional)</span></label>
          <input
            type="text"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            placeholder="e.g. Stroke Rehabilitation"
            maxLength={80}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none transition-all focus:border-[#0368a4] focus:ring-2 focus:ring-blue-100"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#e67424] hover:bg-[#c45e15] active:scale-95 text-white font-bold text-sm rounded-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed">
        {submitting ? (
          <><i className="fas fa-spinner fa-spin" /> Submitting…</>
        ) : (
          <><i className="fas fa-calendar-check" /> Book Appointment</>
        )}
      </button>

      <p className="text-center text-xs text-gray-400">
        <i className="fas fa-lock mr-1" />
        Your information is secure and will never be shared.
      </p>
    </form>
  )
}
