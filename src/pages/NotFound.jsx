import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Brinnova</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-[70vh] flex items-center justify-center bg-[#f8fafc] px-6">
        <div className="text-center max-w-lg">
          <p className="text-8xl font-extrabold text-[#0368a4]/20 mb-4 leading-none">404</p>
          <h1 className="text-3xl font-extrabold text-[#1a2332] mb-3">Page Not Found</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let us help you find what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#0368a4] hover:bg-[#024f7e] text-white font-bold rounded-lg transition-colors text-sm">
              <i className="fas fa-home" /> Go Home
            </Link>
            <Link to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 border-2 border-[#0368a4] text-[#0368a4] hover:bg-[#0368a4] hover:text-white font-bold rounded-lg transition-colors text-sm">
              <i className="fas fa-phone-alt" /> Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
