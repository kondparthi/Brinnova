import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Brinnova</title>
        <meta name="description" content="Read Brinnova's privacy policy to understand how we collect, use and protect your personal information when you use our website or services." />
        <link rel="canonical" href="https://www.brinnovacare.com/privacy-policy" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ label: 'Privacy Policy' }]} />
      <section className="py-5 bg-white">
        <div className="max-w-4xl mx-auto px-6 prose prose-lg text-gray-600 [&_h2]:text-[#1a2332] [&_h2]:font-extrabold [&_strong]:text-[#1a2332]">
          <p className="text-sm text-gray-400">Last updated: November 2024</p>
          <h2>1. Information We Collect</h2>
          <p>When you contact Brinnova, book an appointment, or use our website, we may collect: your name, phone number, email address, and general health enquiry information. We do not collect or store sensitive medical records through this website.</p>
          <h2>2. How We Use Your Information</h2>
          <p>We use collected information solely to: respond to your enquiry, schedule appointments, and send appointment reminders. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
          <h2>3. Cookies</h2>
          <p>Our website uses essential cookies for analytics (Google Analytics) and functionality. No personally identifiable data is collected through cookies. You can disable cookies in your browser settings.</p>
          <h2>4. Data Security</h2>
          <p>All patient and visitor data is stored securely with appropriate technical and organisational measures in compliance with applicable Indian data protection laws.</p>
          <h2>5. Your Rights</h2>
          <p>You have the right to request access to, correction of, or deletion of any personal information we hold about you. Contact us at <strong>care@brinnovacare.com</strong> to make a request.</p>
          <h2>6. Contact</h2>
          <p>For privacy-related questions: <strong>care@brinnovacare.com</strong> | +91 91005 55511</p>
        </div>
      </section>
    </>
  )
}
