import { useState, useEffect, useRef } from 'react'

export function useCounter(target, suffix = '', duration = 2000) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const easeOut = (t) => 1 - Math.pow(1 - t, 3)

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            setValue(Math.floor(easeOut(progress) * target))
            if (progress < 1) requestAnimationFrame(tick)
            else setValue(target)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { ref, display: `${value.toLocaleString()}${suffix}` }
}
