import { useState } from 'react'

export default function FAQAccordion({ faqs, className = '' }) {
  const [open, setOpen] = useState(0)

  return (
    <div className={`divide-y divide-gray-100 rounded-xl border border-gray-100 overflow-hidden ${className}`}>
      {faqs.map((faq, i) => (
        <div key={i} className="bg-white">
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
            aria-controls={`faq-panel-${i}`}
            id={`faq-btn-${i}`}
            className="flex items-start gap-4 w-full text-left px-6 py-5 hover:bg-blue-50/50 transition-colors">
            <span className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${open === i ? 'bg-[#0368a4] text-white' : 'bg-gray-100 text-gray-500'}`}>
              {i + 1}
            </span>
            <span className={`flex-1 font-semibold text-sm leading-relaxed ${open === i ? 'text-[#0368a4]' : 'text-gray-800'}`}>
              {faq.q}
            </span>
            <i className={`fas fa-chevron-down text-xs mt-1 transition-transform shrink-0 ${open === i ? 'rotate-180 text-[#0368a4]' : 'text-gray-400'}`} />
          </button>
          {open === i && (
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              className="px-6 pb-5 pl-16 text-sm text-gray-600 leading-relaxed">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
