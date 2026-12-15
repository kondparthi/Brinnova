import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AppProvider } from '../../context/AppContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import Header from './Header'
import MobileNav from './MobileNav'
import Footer from './Footer'
import FloatingButtons from './FloatingButtons'
import MobileStickyBar from './MobileStickyBar'
import AppointmentModal from '../ui/AppointmentModal'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Inner() {
  useScrollReveal()
  return (
    <>
      <ScrollToTop />
      <Header />
      <MobileNav />
      <main className="pb-16 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <MobileStickyBar />
      <AppointmentModal />
    </>
  )
}

export default function Layout() {
  return (
    <AppProvider>
      <Inner />
    </AppProvider>
  )
}
