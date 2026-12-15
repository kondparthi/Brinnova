import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/sections/CTABanner'

const SPECIALISATIONS = [
  'Neurological Rehabilitation',
  'Post-ICU Discharge Rehabilitation',
  'Respiratory & Critical Illness Rehabilitation',
  'Orthopaedic Rehabilitation',
  'Cardiac Rehabilitation',
  'Chronic Condition Rehabilitation',
  'Geriatric Mobility and Balance Support',
  'Palliative Rehabilitation & Chronic Condition',
  'Post Surgical Rehabilitation',
  'Oncology Services',
  'Spine Rehabilitation',
]

const STATS = [
  { value: '200+', label: 'dedicated inpatient rehabilitation beds' },
  { value: '1:6', label: 'client-to-staff ratio' },
  { value: '2,000+', label: 'patients treated in 2025' },
  { value: '360,000+', label: 'therapy hours delivered' },
  { value: '3 hrs', label: 'avg therapy hours per patient, per day' },
  { value: '4', label: 'locations across Hyderabad, Indore, and Bhubaneswar' },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Brinnova Rehabilitation Center Hyderabad</title>
        <meta
          name="description"
          content="Driven by Care. Defined by Outcomes. Learn about Brinnova's transitional care and rehabilitation services in Hyderabad, our specialised recovery programs, and Brinnova in Numbers."
        />
        <link rel="canonical" href="https://www.brinnovacare.com/about" />
        <meta property="og:title" content="About Us | Brinnova Rehabilitation Center Hyderabad" />
        <meta
          property="og:description"
          content="Driven by Care. Defined by Outcomes. Learn about Brinnova's transitional care and rehabilitation services in Hyderabad, our specialised recovery programs, and Brinnova in Numbers."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/about" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | Brinnova Rehabilitation Center Hyderabad" />
        <meta
          name="twitter:description"
          content="Driven by Care. Defined by Outcomes. Learn about Brinnova's transitional care and rehabilitation services in Hyderabad, our specialised recovery programs, and Brinnova in Numbers."
        />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
      </Helmet>

      <PageHero
        eyebrow="About Us"
        title="Driven by Care. Defined by Outcomes."
        subtitle="Brinnova is a dedicated transitional care facility set in a calm, green, and pollution-free environment in the heart of Hyderabad."
        crumbs={[{ label: 'About' }]}
      />

      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1.4fr_0.9fr] gap-10 items-start">
            <div data-reveal className="space-y-5 text-gray-600 leading-relaxed">
              <span className="eyebrow">Who We Are</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] leading-tight">
                A dedicated rehabilitation destination in Hyderabad
              </h2>
              <p>
                Brinnova is a dedicated transitional care facility set in a calm, green,
                and pollution-free environment in the heart of Hyderabad. Known as one
                of the best rehabilitation centres in Hyderabad, it supports patients
                recovering from conditions such as cancer, neurological disorders,
                polytrauma, and cardiovascular illnesses, helping them transition safely
                from hospital care back to everyday life.
              </p>
              <p>
                As a leading physiotherapy rehabilitation centre in Hyderabad, Brinnova
                offers personalised rehabilitation services designed to restore
                strength, mobility, and independence. Our state-of-the-art 200+ bed
                transitional care network, spread across 65,000 sq. ft. in Banjara
                Hills and HITEC City, combines advanced therapy infrastructure with
                a warm, patient-friendly environment.
              </p>
              <p>
                Wheelchair-accessible ramps, supportive safety features, and
                thoughtfully designed spaces ensure comfort and confidence throughout
                the recovery journey.
              </p>
              <p className="font-semibold text-[#1a2332]">
                Brinnova Rehabilitation Center - A Unit of JSP Healthcare & Research
                Private Limited.
              </p>
            </div>

            <div data-reveal data-delay="100" className="rounded-3xl overflow-hidden bg-[#e8f4fc] min-h-[420px]">
              <img
                src="/assets/img/About%20Us/About%20Us/who%20we%20are.JPG"
                alt="Brinnova rehabilitation care environment"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">Specific Areas of Specialisation</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332]">
              Focused rehabilitation for every stage of recovery
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPECIALISATIONS.map((item, index) => (
              <div
                key={item}
                data-reveal
                data-delay={index * 60}
                className="rounded-2xl border border-[#dfe9f1] bg-white px-6 py-5 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-8 h-8 rounded-full bg-[#e8f4fc] text-[#0368a4] flex items-center justify-center shrink-0">
                    <i className="fas fa-check text-xs" />
                  </div>
                  <p className="font-semibold text-[#1a2332] leading-snug">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">Brinnova in Numbers</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2332]">
              Care, scale, and outcomes you can trust
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6 text-center">
            {STATS.map((stat, index) => (
              <div key={stat.label} data-reveal data-delay={index * 70}>
                <div className="text-3xl md:text-4xl font-extrabold text-[#e67424] mb-2 leading-none whitespace-nowrap">
                  {stat.value}
                </div>
                <p className="text-sm text-gray-500 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
