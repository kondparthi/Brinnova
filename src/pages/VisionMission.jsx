import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/sections/CTABanner'

export default function VisionMission() {
  return (
    <>
      <Helmet>
        <title>Vision and Mission | Brinnova Transitional Care</title>
        <meta name="description" content="Brinnova's vision: to be India's most trusted name in rehabilitation and transitional care. Our mission: helping every patient achieve their fullest possible recovery." />
        <link rel="canonical" href="https://www.brinnovacare.com/vision-mission" />
        <meta property="og:title" content="Vision & Mission | Brinnova Transitional Care" />
        <meta property="og:description" content="Brinnova's vision: to be India's most trusted name in rehabilitation and transitional care. Our mission: helping every patient achieve their fullest possible recovery." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/vision-mission" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vision & Mission | Brinnova Transitional Care" />
        <meta name="twitter:description" content="Brinnova's vision: to be India's most trusted name in rehabilitation and transitional care. Our mission: helping every patient achieve their fullest possible recovery." />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
      </Helmet>

      <PageHero
        eyebrow="Vision & Mission"
        title="Defining the Future of Rehabilitation Care"
        subtitle="Our vision and mission define every clinical decision, every hire, and every investment we make at Brinnova."
        crumbs={[{ label: 'Vision & Mission' }]}
      />

      <section className="py-5 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div data-reveal className="bg-gradient-to-br from-[#0368a4] to-[#024f7e] rounded-2xl p-10 text-white">
            <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center mb-6">
              <i className="fas fa-eye text-white text-2xl" />
            </div>
            <h2 className="text-2xl font-extrabold mb-4 text-white">Our Vision</h2>
            <p className="text-blue-100 leading-relaxed text-lg">
              Brinnova is a space where health is the focus on everyone's minds. We wish to stay in the hearts of our patients and their families as a trustworthy, reliable, and understanding institution wherein they found relief at a time of crisis.
            </p>
          </div>

          <div data-reveal data-delay="100" className="bg-gradient-to-br from-[#e67424] to-[#c45e15] rounded-2xl p-10 text-white">
            <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center mb-6">
              <i className="fas fa-bullseye text-white text-2xl" />
            </div>
            <h2 className="text-2xl font-extrabold mb-4 text-white">Our Mission</h2>
            <p className="text-orange-100 leading-relaxed text-lg">
              The mission of Brinnova is to become the premium hospital in Hyderabad for post-operative care. With state-of-the-art technology, trained &amp; empathetic doctors, nurses, staff, and splendid infrastructure, we aim to be a haven for health, promoting longevity, vitality and independence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#1767B4]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 text-sm text-white/90 border border-white/30 px-4 py-1.5 rounded-full mb-5 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            Brinnova in Figures
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
            Delivering Measurable<br />Impact in Transitional<br />Care.
          </h2>
          <p className="text-blue-100 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Brinnova stands among the best rehabilitation centres in Hyderabad, where advanced care meets compassionate healing. Through specialised rehabilitation services, each milestone achieved and every statistic recorded represents a journey of resilience, progress, and renewed confidence.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 text-left">
            {[
              { value: '2,000+', label: 'Patients Treated in 2025' },
              { value: '360,000+', label: 'Therapy Hours Delivered' },
              { value: '200+', label: 'Dedicated Inpatient Beds' },
              { value: '1:6', label: 'Client-to-Staff Ratio' },
              { value: '3 hrs', label: 'Avg Therapy Hours Per Patient, Per Day' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="min-h-[145px] bg-white/10 rounded-xl p-4 sm:p-5 border border-white/20 text-center flex flex-col items-center justify-center"
              >
                <p className="text-2xl sm:text-3xl xl:text-[2rem] font-bold text-white mb-2 leading-none whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="max-w-[11rem] text-[11px] sm:text-xs xl:text-[13px] text-blue-100 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
