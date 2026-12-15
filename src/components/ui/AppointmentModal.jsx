import { useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import LeadForm from './LeadForm'

export default function AppointmentModal() {
  const { modalOpen, modalService, closeModal } = useApp()

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])

  if (!modalOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={closeModal} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0368a4] to-[#024f7e] rounded-t-2xl px-6 py-5 text-white">
          <button onClick={closeModal} aria-label="Close"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <i className="fas fa-times text-sm" />
          </button>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-[#e67424] flex items-center justify-center">
              <i className="fas fa-calendar-check" />
            </div>
            <h2 className="text-lg font-bold">Book Appointment</h2>
          </div>
          <p className="text-blue-100 text-sm">Our team will call you back within 30 minutes.</p>
        </div>

        {/* Form */}
        <div className="p-6">
          <LeadForm serviceDefault={modalService} compact onSuccess={closeModal} />
        </div>
      </div>
    </div>
  )
}
