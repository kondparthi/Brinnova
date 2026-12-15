import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/sections/CTABanner'
import { team } from '../data/team'

export default function Specialists() {
  return (
    <>
      <Helmet>
        <title>Our Specialists &amp; Medical Team | Brinnova</title>
        <meta name="description" content="Meet the multidisciplinary team at Brinnova — 15+ specialist doctors, 30+ physiotherapists, expert nurses and therapists, all dedicated to your recovery." />
        <link rel="canonical" href="https://www.brinnovacare.com/specialists" />
        <meta property="og:title" content="Our Specialists & Medical Team | Brinnova" />
        <meta property="og:description" content="Meet the multidisciplinary team at Brinnova — 15+ specialist doctors, 30+ physiotherapists, expert nurses and therapists, all dedicated to your recovery." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/specialists" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Specialists & Medical Team | Brinnova" />
        <meta name="twitter:description" content="Meet the multidisciplinary team at Brinnova — 15+ specialist doctors, 30+ physiotherapists, expert nurses and therapists, all dedicated to your recovery." />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
      </Helmet>

      <PageHero
        eyebrow="Our Specialists"
        title="A World-Class Team for Your Recovery"
        subtitle="At Brinnova, every discipline involved in your recovery is led by experienced, qualified specialists — working together as a unified team."
        crumbs={[{ label: 'Our Specialists' }]}
        showForm
      />

      {/* Team Grid */}
      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332]">Multidisciplinary Expertise</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#0368a4] to-[#e67424] rounded-full mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-reveal>
            {team.map((member, i) => (
              <div key={member.title} data-delay={i * 60}
                className="bg-white border border-gray-100 rounded-xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e8f4fc] to-[#d0e8f7] flex items-center justify-center mx-auto mb-4">
                  <i className={`${member.icon} text-[#0368a4] text-2xl`} />
                </div>
                <p className="text-2xl font-extrabold text-[#0368a4] mb-0.5">{member.count}</p>
                <h3 className="font-bold text-[#1a2332] text-sm mb-2">{member.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Multidisciplinary */}
      <section className="py-5 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="eyebrow">The MDT Advantage</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] mb-5">Why a Multidisciplinary Team Matters</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Complex conditions like stroke, TBI, and post-ICU recovery cannot be managed by any single specialist alone. The evidence consistently shows that a coordinated MDT approach produces better outcomes, shorter stays, and more satisfied families.
          </p>
          <div className="grid sm:grid-cols-3 gap-7 text-left">
            {[
              { icon: 'fas fa-sync', title: 'Coordinated Care Plans', desc: 'All disciplines meet weekly to review goals and align care — no siloed decisions.' },
              { icon: 'fas fa-comments', title: 'Transparent Communication', desc: 'Families receive regular MDT updates so they always know how their loved one is progressing.' },
              { icon: 'fas fa-bullseye', title: 'Outcome-Focused Goals', desc: 'Every MDT meeting produces updated, measurable recovery goals tracked daily by nursing staff.' },
            ].map((item, i) => (
              <div key={item.title} data-reveal data-delay={i * 80}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-[#e8f4fc] flex items-center justify-center mb-3">
                  <i className={`${item.icon} text-[#0368a4]`} />
                </div>
                <h3 className="font-bold text-[#1a2332] text-sm mb-2">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
