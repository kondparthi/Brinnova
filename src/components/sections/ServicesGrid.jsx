import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

const SERVICES = [
  { slug: 'neurological-recovery',    title: 'Neurological\nRehabilitation',             svg: '/assets/img/Neurological  Recovery.svg' },
  { slug: 'post-icu-discharge',       title: 'Post-ICU Discharge\nRehabilitation',        svg: '/assets/img/Post-ICU  Discharge.svg' },
  { slug: 'respiratory-recovery',     title: 'Respiratory & Critical\nIllness Rehabilitation', svg: '/assets/img/Critical Illness Recovery.svg' },
  { slug: 'orthopaedic-recovery',     title: 'Orthopaedic\nRehabilitation',              svg: '/assets/img/Orthopaedic Injury Recovery.svg' },
  { slug: 'cardio-rehab',             title: 'Cardiac\nRehabilitation',                  svg: '/assets/img/Cardiac  Rehabilitation.svg' },
  { slug: 'oncology-rehab',           title: 'Oncology\nRehabilitation',                 svg: '/assets/img/Oncology   Rehabilitation.svg' },
  { slug: 'geriatric-rehabilitation', title: 'Geriatric Mobility and\nBalance Support',   svg: '/assets/img/Geriatric Mobility & Balance Support.svg' },
  { slug: 'palliative-rehab',         title: 'Palliative Rehabilitation\n& Chronic Condition', svg: '/assets/img/Palliative  Rehabilitation.svg' },
  { slug: 'post-surgical',            title: 'Post Surgical\nRehabilitation',            svg: '/assets/img/Post-Surgical  Recovery.svg' },
  { slug: 'spine-rehabilitation',     title: 'Spine\nRehabilitation',                    svg: '/assets/img/Spine_Rehabilitation.svg' },
]

export default function ServicesGrid() {
  const { openModal } = useApp()

  return (
    <section className="py-16 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">

        {/* Split header */}
        <div className="grid lg:grid-cols-[0.9fr_1fr] lg:items-center gap-10 mb-12">
          <div className="overflow-hidden rounded-2xl bg-[#e8f4fc] aspect-[16/10]">
            <img
              src="/assets/img/Home%20Page/Rebuilding%20Strength..png"
              alt="Brinnova rehabilitation therapy"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              We Help You Heal
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
              Rebuilding Strength.<br />Restoring Confidence.
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              At Brinnova Care, healing is more than a process—it's our promise. Recognised as the best rehabilitation centre in Hyderabad, our transitional care and rehabilitation programs are thoughtfully designed to support you at every stage of your journey back to strength and independence.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              With personalised therapies, compassionate care, and a dedicated team guiding your progress, Brinnova Care continues to stand among the best rehabilitation centres in Hyderabad, helping patients regain confidence, mobility, and a better quality of life.
            </p>
            <button
              onClick={() => openModal()}
              className="inline-flex items-center gap-3 mt-6 px-7 py-3.5 bg-[#e67424] hover:bg-[#c45e15] text-white font-semibold rounded-full transition-colors text-sm shadow-md">
              Book Consultation
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <i className="fas fa-arrow-right text-[11px]" />
              </span>
            </button>
          </div>
        </div>

        {/* 3-column service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((svc) => (
            <Link
              key={svc.slug}
              to={`/services/${svc.slug}`}
              className="group flex items-center gap-5 bg-[#EBF4FC] hover:bg-[#D6EAF8] border border-[#D0E8F5] rounded-2xl p-6 transition-colors duration-200">
              {/* Icon box */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-[#0A3E6B] flex items-center justify-center">
                {svc.svg
                  ? <img src={svc.svg} alt={svc.title} className="w-8 h-8 object-contain" />
                  : <i className={`${svc.icon} text-white text-xl`} />}
              </div>
              {/* Title */}
              <p className="flex-1 font-bold text-gray-900 text-base leading-snug whitespace-pre-line">
                {svc.title}
              </p>
              {/* Arrow circle */}
              <div className="shrink-0 w-9 h-9 rounded-full border-2 border-gray-300 group-hover:border-[#0368a4] group-hover:bg-[#0368a4] flex items-center justify-center transition-all duration-200">
                <i className="fas fa-arrow-right text-[11px] text-gray-400 group-hover:text-white transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
