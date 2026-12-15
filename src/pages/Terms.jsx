import { Helmet } from 'react-helmet-async'
import PageHero from '../components/ui/PageHero'

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms of Service | Brinnova</title>
        <meta name="description" content="Review Brinnova's terms of service governing the use of our website and healthcare services." />
        <link rel="canonical" href="https://www.brinnovacare.com/terms" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <PageHero eyebrow="Legal" title="Terms of Service" crumbs={[{ label: 'Terms of Service' }]} />
      <section className="py-5 bg-white">
        <div className="max-w-4xl mx-auto px-6 prose prose-lg text-gray-600 [&_h2]:text-[#1a2332] [&_h2]:font-extrabold [&_strong]:text-[#1a2332]">
          <p className="text-sm text-gray-400">Last updated: November 2024</p>
          <h2>1. Website Use</h2>
          <p>This website is operated by Brinnova Healthcare Pvt Ltd. By accessing this website, you agree to these terms. The content on this website is for general informational purposes only and does not constitute medical advice.</p>
          <h2>2. Medical Information Disclaimer</h2>
          <p>All content on brinnovacare.com is for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or qualified health provider with any questions regarding a medical condition.</p>
          <h2>3. Intellectual Property</h2>
          <p>All content, logos, images, and materials on this website are the property of Brinnova Healthcare Pvt Ltd and are protected by copyright. Reproduction without written permission is prohibited.</p>
          <h2>4. Limitation of Liability</h2>
          <p>Brinnova Healthcare Pvt Ltd will not be liable for any damages arising from use of this website or reliance on its content. The website is provided on an "as is" basis without warranties of any kind.</p>
          <h2>5. Governing Law</h2>
          <p>These terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of courts in Hyderabad, Telangana.</p>
          <h2>6. Contact</h2>
          <p>For legal enquiries: <strong>care@brinnovacare.com</strong> | Brinnova Healthcare Pvt Ltd, Hyderabad.</p>
        </div>
      </section>
    </>
  )
}
