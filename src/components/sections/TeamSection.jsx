import SectionHeader from '../ui/SectionHeader'
import { team } from '../../data/team'

export default function TeamSection() {
  return (
    <section className="py-5 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Our Team"
          title="Led by India's Best Healthcare Professionals"
          desc="Each discipline in our multidisciplinary team is led by experienced, qualified specialists with deep expertise in rehabilitation medicine."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4" data-reveal>
          {team.map((member, i) => (
            <div key={member.title} data-delay={i * 50}
              className="bg-white rounded-xl p-5 text-center border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#e8f4fc] to-[#dce9f8] flex items-center justify-center mx-auto mb-3">
                <i className={`${member.icon} text-[#0368a4] text-xl`} />
              </div>
              <p className="text-lg font-extrabold text-[#0368a4] mb-0.5">{member.count}</p>
              <p className="text-xs font-bold text-[#1a2332] leading-tight">{member.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
