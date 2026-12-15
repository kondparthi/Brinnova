import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Respect optional delay via data-delay="0.2s"
            const delay = entry.target.dataset.delay || '0s'
            entry.target.style.transitionDelay = delay
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    // Observe all current [data-reveal] elements not yet revealed
    function observeAll() {
      document.querySelectorAll('[data-reveal]:not(.visible)').forEach((el) => io.observe(el))
    }

    observeAll()

    // Watch for new nodes added by lazy-loaded pages / route changes
    const mo = new MutationObserver(observeAll)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
