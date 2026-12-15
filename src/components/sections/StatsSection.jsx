import { useCounter } from '../../hooks/useCounter'
import { stats } from '../../data/stats'

function StatCard({ value, suffix, label, icon }) {
  const { ref, display } = useCounter(value, suffix)

  return (
    <div ref={ref} className="text-center p-4 sm:p-5 min-w-0" data-reveal data-delay="0">
      <div className="w-14 h-14 rounded-full bg-[#e8f4fc] flex items-center justify-center mx-auto mb-4">
        <i className={`${icon} text-[#0368a4] text-xl`} />
      </div>
      <p className="text-2xl sm:text-3xl font-extrabold text-[#0368a4] mb-1 leading-none whitespace-nowrap">
        {display || '0' + suffix}
      </p>
      <p className="text-[11px] sm:text-xs text-gray-500 font-medium leading-snug">{label}</p>
    </div>
  )
}

export default function StatsSection() {
  return (
    <section className="py-5 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
