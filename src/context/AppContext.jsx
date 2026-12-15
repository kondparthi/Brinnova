// src/context/AppContext.jsx
import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [modalOpen, setModalOpen]         = useState(false)
  const [modalService, setModalService]   = useState('')

  const openModal = useCallback((service = '') => {
    setModalService(service)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => setModalOpen(false), [])

  const openMobileNav  = useCallback(() => setMobileNavOpen(true), [])
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), [])

  return (
    <AppContext.Provider value={{
      mobileNavOpen, openMobileNav, closeMobileNav,
      modalOpen, modalService, openModal, closeModal,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
