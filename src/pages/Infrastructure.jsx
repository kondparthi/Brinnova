import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/sections/CTABanner'
import Gallery from '../components/sections/Gallery'

const FEATURES = [
  { icon: 'fas fa-bed', title: '200+ Hospital-Grade Beds', desc: 'Spacious, well-equipped single and shared rooms designed for recovery and family participation.' },
  { icon: 'fas fa-dumbbell', title: 'State-of-the-Art Rehab Gym', desc: 'Fully equipped physiotherapy and rehabilitation gym with advanced mobilisation and strengthening equipment.' },
  { icon: 'fas fa-procedures', title: 'ICU Step-Down Bays', desc: 'Dedicated step-down ICU beds with ventilator support, non-invasive ventilation, and 24×7 monitoring.' },
  { icon: 'fas fa-comments', title: 'Speech Therapy Lab', desc: 'Specialist speech-language pathology room equipped for aphasia, dysphagia, and voice therapy.' },
  { icon: 'fas fa-wifi', title: 'Smart Care Technology', desc: 'Electronic patient records, real-time vitals monitoring, and digital family communication systems.' },
  { icon: 'fas fa-utensils', title: 'Dietitian Kitchen', desc: 'On-site commercial kitchen for fresh, therapeutic meal preparation supervised by our clinical dietitian.' },
  { icon: 'fas fa-laugh', title: 'Activity & Recreation Room', desc: 'Dedicated space for cognitive rehabilitation, social activities, and patient wellbeing programmes.' },
  { icon: 'fas fa-parking', title: 'Ample Parking & Accessibility', desc: 'Wheelchair-accessible entrances, wide corridors, and ample free parking for patients and families.' },
]

const HIGH_END_FACILITIES = [
  {
    icon: 'fas fa-user-md',
    title: 'In-house Physician',
    desc: 'Round the clock, whenever you need a qualified doctor by your side.',
  },
  {
    icon: 'fas fa-bed',
    title: 'Luxurious suites',
    desc: 'To help you feel completely at home, and have a family member with you.',
  },
  {
    icon: 'fas fa-ambulance',
    title: 'Ambulance facility',
    desc: 'To rush patients to hospital the moment they display symptoms which call for immediate attention.',
  },
  {
    icon: 'fas fa-door-open',
    title: 'Bright and cheerful private rooms',
    desc: 'Privacy and comfort, while still having access to medical professionals who are at your service 24x7.',
  },
]

export default function Infrastructure() {
  return (
    <>
      <Helmet>
        <title>Infrastructure &amp; Facilities | Brinnova</title>
        <meta name="description" content="Explore Brinnova's world-class infrastructure — 100+ beds, rehab gym, ICU step-down bays, speech therapy lab, and advanced care technology at both Hyderabad centres." />
        <link rel="canonical" href="https://www.brinnovacare.com/infrastructure" />
        <meta property="og:title" content="Infrastructure & Facilities | Brinnova" />
        <meta property="og:description" content="Explore Brinnova's world-class infrastructure — 100+ beds, rehab gym, ICU step-down bays, speech therapy lab, and advanced care technology at both Hyderabad centres." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/infrastructure" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Infrastructure & Facilities | Brinnova" />
        <meta name="twitter:description" content="Explore Brinnova's world-class infrastructure — 100+ beds, rehab gym, ICU step-down bays, speech therapy lab, and advanced care technology at both Hyderabad centres." />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
      </Helmet>

      <PageHero
        eyebrow="Infrastructure &amp; Facilities"
        title="Spaces That Support Every Step of Recovery"
        subtitle="Every inch of our centres has been designed with one goal in mind — creating the optimal physical environment to support your recovery journey."
        crumbs={[{ label: 'Infrastructure' }]}
      />

      {/* Physiotherapy Center */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="eyebrow">World Class Physiotherapy Center</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] mt-2">Advanced Rehabilitation, Personalised for You</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#0368a4] to-[#e67424] rounded-full mx-auto mt-4" />
          </div>
          <div className="space-y-5 text-gray-600 text-lg leading-relaxed">
            <p>
              At Brinnova, recognised as the best rehabilitation centre in Hyderabad, recovery is powered by one of the most advanced physiotherapy facilities in transitional care. Our fully equipped physiotherapy rehabilitation centre in Hyderabad, spread across 3,000 sq. ft., helps patients rebuild mobility, strength, and confidence through every stage of recovery.
            </p>
            <p>
              Our rehabilitation services are highly personalised, with customised therapy plans designed by experienced physiotherapists to restore movement and support long-term recovery. We follow internationally recognised protocols, with a team trained by global experts.
            </p>
            <p>
              Advanced technologies such as Virtual Reality-based physiotherapy, laser-assisted therapy, Functional Electrical Stimulation, biofeedback systems, and high-power laser equipment enhance outcomes—reinforcing Brinnova's position as the best rehabilitation centre in Hyderabad for progressive, comprehensive care.
            </p>
          </div>
        </div>
      </section>

      {/* Recreation */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="eyebrow">Entertainment &amp; Recreation</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] mt-2">Recovery Beyond Therapy</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#0368a4] to-[#e67424] rounded-full mx-auto mt-4" />
          </div>
          <div className="space-y-5 text-gray-600 text-lg leading-relaxed">
            <p>
              At Brinnova, the best rehabilitation centre in Hyderabad, recovery extends beyond clinical care through thoughtfully designed recreational spaces. Our holistic rehabilitation services include access to a rooftop garden and café, encouraging patients to engage in gentle outdoor activities.
            </p>
            <p>
              Recognised among leading physiotherapy centres in Hyderabad, we promote movement, fresh air, and light activity as part of the healing journey—helping patients regain strength, mobility, and a positive mindset.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
            <div>
              <span className="eyebrow">High-End Facilities</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] mt-2">
                Comfort, speed, and clinical support when families need it most
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {HIGH_END_FACILITIES.map((item) => (
                <div key={item.title} className="flex gap-4 rounded-xl border border-gray-100 bg-[#f8fafc] p-5">
                  <div className="w-11 h-11 rounded-full border border-[#e67424] text-[#e67424] flex items-center justify-center shrink-0">
                    <i className={`${item.icon} text-base`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a2332] mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">World-Class Facilities</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332]">Everything You Need, Under One Roof</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#0368a4] to-[#e67424] rounded-full mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7" data-reveal>
            {FEATURES.map((f, i) => (
              <div key={f.title} data-delay={i * 60}
                className="bg-white border border-gray-100 rounded-xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#e8f4fc] flex items-center justify-center mb-4">
                  <i className={`${f.icon} text-[#0368a4] text-lg`} />
                </div>
                <h3 className="font-bold text-[#1a2332] text-sm mb-2">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Gallery />
      <CTABanner />
    </>
  )
}
