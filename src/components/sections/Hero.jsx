import { useEffect, useState } from 'react'

const DESKTOP_VIDEO = '/assets/video/Desktop%20Verison.mp4'
const MOBILE_VIDEO = '/assets/video/Mobile%20verison%20.mp4'

function getHeroVideo() {
  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
    return MOBILE_VIDEO
  }

  return DESKTOP_VIDEO
}

export default function Hero() {
  const [videoSrc, setVideoSrc] = useState(getHeroVideo)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const updateVideo = () => setVideoSrc(mediaQuery.matches ? MOBILE_VIDEO : DESKTOP_VIDEO)

    updateVideo()
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateVideo)
    } else {
      mediaQuery.addListener(updateVideo)
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', updateVideo)
      } else {
        mediaQuery.removeListener(updateVideo)
      }
    }
  }, [])

  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <video
        key={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Gradient overlay — header area only (top ~120px) */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{ height: '120px', background: 'linear-gradient(to bottom, rgba(26,37,71,0.80) 0%, rgba(26,37,71,0.00) 100%)' }}
      />
    </section>
  )
}
