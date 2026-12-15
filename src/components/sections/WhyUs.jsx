import { useCounter } from '../../hooks/useCounter'

const STATS_ALL = [
  { value: null, raw: '2,000+', label: 'Patients Treated in 2025' },
  { value: null, raw: '200+', label: 'Dedicated Inpatient Rehabilitation Beds' },
  { value: null, raw: '1:6', label: 'Client-to-Staff Ratio' },
  { value: null, raw: '360,000+', label: 'Therapy Hours Delivered' },
  { value: null, raw: '3 Hours', label: 'Average Therapy Hours Per Patient, Per Day' },
]

function CountStat({ value, suffix, raw, label }) {
  const { ref, display: counted } = useCounter(value || 0, suffix || '', 2000)
  const shown = raw ? raw : ((counted || '0') + suffix)

  return (
    <div ref={ref} className="min-w-0">
      <p className="text-[18px] sm:text-[20px] font-normal text-white leading-none mb-1.5 whitespace-nowrap">{shown}</p>
      <p className="max-w-[10rem] text-[11px] sm:text-xs text-blue-100 leading-snug">{label}</p>
    </div>
  )
}

export default function WhyUs() {
  return (
    <section className="w-full flex flex-col lg:flex-row min-h-[480px]">

      {/* Left — photo */}
      <div className="lg:w-1/2 relative min-h-[280px] lg:min-h-[480px]">
        <img
          src="/assets/img/impact.png"
          alt="Brinnova rehabilitation care"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Right — blue stats panel */}
      <div className="lg:w-1/2 bg-[#1767B4] flex items-center px-6 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-xl">

          {/* Pill badge */}
          <span className="inline-flex items-center gap-2 text-sm text-white/90 border border-white/30 px-4 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            Brinnova in Figures
          </span>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
            Delivering Measurable<br />Impact in Transitional<br />Care.
          </h2>

          {/* Description */}
          <p className="text-blue-100 text-sm leading-relaxed mb-8">
            Brinnova stands among the best rehabilitation centres in Hyderabad, where
            advanced care meets compassionate healing. Through specialised rehabilitation
            services, every milestone represents resilience, progress, and renewed confidence.
          </p>

          {/* Stats grid — responsive 5 columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {STATS_ALL.map((s) => (
              <CountStat key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
