import { Helmet } from 'react-helmet-async'
import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import BookingBar from '../components/sections/BookingBar'
import WhyUs from '../components/sections/WhyUs'
import ServicesGrid from '../components/sections/ServicesGrid'
import RehabZones from '../components/sections/RehabZones'
import MarqueeStrip from '../components/sections/MarqueeStrip'
import AboutSection from '../components/sections/AboutSection'
import StaffSection from '../components/sections/StaffSection'
import RehabZonesGrid from '../components/sections/RehabZonesGrid'
import ComparisonTable from '../components/sections/ComparisonTable'
import VideoTestimonials from '../components/sections/VideoTestimonials'
import LocationsStrip from '../components/sections/LocationsStrip'
import FAQAccordion from '../components/ui/FAQAccordion'
import { faqs } from '../data/faqs'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Brinnova — Best Transitional Care &amp; Rehabilitation Centre in Hyderabad</title>
        <meta name="description" content="Brinnova is Hyderabad's leading NABH-certified transitional care and rehabilitation centre. 15+ specialist doctors, 100+ beds, 24×7 care. Stroke rehab, post-ICU care, physiotherapy & more." />
        <link rel="canonical" href="https://www.brinnovacare.com/" />
        <meta property="og:title" content="Brinnova — Best Transitional Care & Rehabilitation Centre in Hyderabad" />
        <meta property="og:description" content="NABH-certified rehabilitation centre with 15+ specialist doctors, 100+ beds, 24×7 care across 2 Hyderabad centres." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Brinnova — Best Transitional Care & Rehabilitation Centre in Hyderabad" />
        <meta name="twitter:description" content="NABH-certified rehabilitation centre with 15+ specialist doctors, 100+ beds, 24×7 care across 2 Hyderabad centres." />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalOrganization",
          "name": "Brinnova",
          "url": "https://www.brinnovacare.com",
          "logo": "https://www.brinnovacare.com/assets/img/logo.png",
          "description": "Brinnova is Hyderabad's leading NABH-certified transitional care and rehabilitation centre.",
          "medicalSpecialty": ["PhysicalTherapy", "Neurological", "Geriatrics"],
          "telephone": "+919100555511",
          "email": "care@brinnovacare.com",
          "sameAs": [
            "https://www.facebook.com/brinnovacare",
            "https://www.instagram.com/brinnovacare/",
            "https://www.youtube.com/channel/UCk6L23DPxvMYgRllGRcK7Mg"
          ],
          "location": [
            {
              "@type": "MedicalClinic",
              "name": "Brinnova HITEC City",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "2-91/78/RS, White Field Rd, Whitefields, HITEC City",
                "addressLocality": "Hyderabad",
                "addressRegion": "Telangana",
                "postalCode": "500084",
                "addressCountry": "IN"
              },
              "telephone": "+919100555511",
              "openingHours": "Mo-Su 00:00-24:00"
            },
            {
              "@type": "MedicalClinic",
              "name": "Brinnova Banjara Hills",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "H. No 8-2-686/7/10, Rd Number 12, Banjara Hills",
                "addressLocality": "Hyderabad",
                "addressRegion": "Telangana",
                "postalCode": "500034",
                "addressCountry": "IN"
              },
              "telephone": "+919100555511",
              "openingHours": "Mo-Su 00:00-24:00"
            }
          ]
        })}</script>
      </Helmet>

      <Hero />
      <TrustBar />
      <BookingBar />
      <ServicesGrid />
      <WhyUs />
      <RehabZones />
      <MarqueeStrip />
      <RehabZonesGrid />
      <StaffSection />
      <AboutSection />
      <ComparisonTable />
      <VideoTestimonials />
      <LocationsStrip />

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              FAQ
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

    </>
  )
}
