import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'
import LeadForm from '../components/ui/LeadForm'
import { PHONE_HREF, PHONE, EMAIL_HREF, EMAIL, WHATSAPP } from '../data/site'
import { locations } from '../data/locations'

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Brinnova — Book Appointment | Hyderabad</title>
        <meta name="description" content="Contact Brinnova for appointments, admissions, or enquiries. Open 24×7. Call +91 91005 55511, WhatsApp, or visit either Hyderabad centre." />
        <link rel="canonical" href="https://www.brinnovacare.com/contact" />
        <meta property="og:title" content="Contact Brinnova — Book Appointment | Hyderabad" />
        <meta property="og:description" content="Contact Brinnova for appointments, admissions, or enquiries. Open 24×7. Call +91 91005 55511, WhatsApp, or visit either Hyderabad centre." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/contact" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Brinnova — Book Appointment | Hyderabad" />
        <meta name="twitter:description" content="Contact Brinnova for appointments, admissions, or enquiries. Open 24×7. Call +91 91005 55511, WhatsApp, or visit either Hyderabad centre." />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
      </Helmet>

      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch — We're Available 24×7"
        subtitle="Whether you need urgent admission, want to book a consultation, or have a question — our team is always ready to help."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14">

            {/* Form */}
            <div data-reveal>
              <h2 className="text-2xl font-extrabold text-[#1a2332] mb-2">Book an Appointment</h2>
              <p className="text-gray-500 text-sm mb-8">Fill in your details and our care coordinator will call you back within 30 minutes.</p>
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                <LeadForm />
              </div>
            </div>

            {/* Contact info */}
            <div data-reveal data-delay="100">
              <h2 className="text-2xl font-extrabold text-[#1a2332] mb-2">Contact Information</h2>
              <p className="text-gray-500 text-sm mb-8">Our admissions team is available 24 hours a day, 7 days a week.</p>

              <div className="space-y-4 mb-10">
                {[
                  { icon: 'fas fa-phone-alt', label: 'Phone', value: PHONE, href: PHONE_HREF },
                  { icon: 'fas fa-envelope', label: 'Email', value: EMAIL, href: EMAIL_HREF },
                  { icon: 'fas fa-clock', label: 'Hours', value: 'Open 24 × 7, all days' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 p-4 bg-[#f8fafc] rounded-xl border border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-[#e8f4fc] flex items-center justify-center shrink-0">
                      <i className={`${item.icon} text-[#0368a4]`} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-bold text-[#1a2332] hover:text-[#0368a4] transition-colors">{item.value}</a>
                      ) : (
                        <p className="font-bold text-[#1a2332]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Locations */}
              <h3 className="font-bold text-[#1a2332] mb-4">Our Centres</h3>
              <div className="space-y-4">
                {locations.filter((l) => l.status === 'open').map((loc) => (
                  <div key={loc.slug} className="p-5 bg-[#f8fafc] rounded-xl border border-gray-100">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-[#1a2332] text-sm">{loc.fullTitle}</p>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{loc.address}</p>
                      </div>
                      <a href={loc.googleMaps} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#0368a4] hover:underline whitespace-nowrap">
                        Get Directions →
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-3 w-full py-4 bg-[#25d366] hover:bg-[#1aad54] text-white font-bold rounded-xl transition-colors text-sm">
                <i className="fab fa-whatsapp text-xl" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
