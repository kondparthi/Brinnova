import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Layout from './components/layout/Layout'
import ErrorBoundary from './components/ErrorBoundary'

// Eager-load Home for LCP, lazy-load everything else
import Home from './pages/Home'

const About         = lazy(() => import('./pages/About'))
const VisionMission = lazy(() => import('./pages/VisionMission'))
const Specialists   = lazy(() => import('./pages/Specialists'))
const Infrastructure = lazy(() => import('./pages/Infrastructure'))
const Blog          = lazy(() => import('./pages/Blog'))
const BlogSingle    = lazy(() => import('./pages/BlogSingle'))
const Contact       = lazy(() => import('./pages/Contact'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms         = lazy(() => import('./pages/Terms'))
const NotFound      = lazy(() => import('./pages/NotFound'))
const ServicePage   = lazy(() => import('./pages/services/ServicePage'))
const LocationPage  = lazy(() => import('./pages/locations/LocationPage'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-10 h-10 border-4 border-[#c8dff0] border-t-[#0368a4] rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="vision-mission" element={<VisionMission />} />
              <Route path="specialists" element={<Specialists />} />
              <Route path="infrastructure" element={<Infrastructure />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blogs" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogSingle />} />
              <Route path="contact" element={<Contact />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="services/:slug" element={<ServicePage section="services" />} />
              <Route path="rehab-zones/:slug" element={<ServicePage section="rehab-zones" />} />
              <Route path="locations/:slug" element={<LocationPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="admin" element={<AdminDashboard />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
