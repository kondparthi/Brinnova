import { useState } from 'react'

const ROOMS = [
  {
    img: '/assets/img/gallery/gallery-1.jpg',
    title: 'Healing Bay',
    desc: 'A clinically monitored shared recovery space at the best rehabilitation centre in Hyderabad, designed for safe recovery with expert physiotherapy services.',
  },
  {
    img: '/assets/img/gallery/gallery-3.jpg',
    title: 'Twin Wellness Room',
    desc: 'A thoughtfully designed twin-occupancy room at a leading rehab centre in Hyderabad, offering comfort, and personalised rehabilitation services.',
  },
  {
    img: '/assets/img/gallery/gallery-4.jpg',
    title: 'Private Recovery Room',
    desc: 'A quiet, private healing space within one of the trusted physiotherapy centres in Hyderabad, focused on personalised care, therapy support, and recovery.',
  },
  {
    img: '/assets/img/gallery/gallery-5.jpg',
    title: 'Premier Recovery Suite',
    desc: 'A spacious suite for extended stays at the best rehabilitation centre in Hyderabad, with comfortable accommodation and comprehensive rehabilitation services.',
  },
  {
    img: '/assets/img/gallery/gallery-8.jpg',
    title: 'Platinum Recovery Suite',
    desc: 'An exclusive premium suite at a top rehab centre in Hyderabad, with separate patient and attendant areas, modern amenities, and access to advanced physiotherapy services for a comfortable recovery.',
  },
]

export default function RehabZones() {
  const [active, setActive] = useState(2)
  const [mobileActive, setMobileActive] = useState(null)

  return (
    <section className="py-16 bg-white" id="rooms">
      <div className="max-w-7xl mx-auto px-6">

        {/* Split header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              Room Categories
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              Comfortable Recovery<br />Spaces Designed Around<br />You
            </h2>
          </div>
          <div className="max-w-sm lg:pt-4">
            <p className="text-gray-500 text-sm leading-relaxed">
              Recognised as the best rehabilitation centre in Hyderabad, every room
              is thoughtfully designed to promote healing, comfort, and dignity. From
              shared care spaces to premium private suites, our accommodations combine
              expert physiotherapy services and personalised rehabilitation care.
            </p>
          </div>
        </div>

        {/* Mobile grid — tap to expand */}
        <div className="grid grid-cols-2 gap-3 lg:hidden">
          {ROOMS.map((room, i) => (
            <div
              key={i}
              onClick={() => setMobileActive(mobileActive === i ? null : i)}
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ height: mobileActive === i ? '260px' : '140px', transition: 'height 0.4s ease' }}
            >
              <img
                src={room.img}
                alt={room.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)' }} />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <span className="inline-block bg-[#e67424] text-white text-xs font-bold px-2.5 py-1 rounded-md mb-1">
                  {room.title}
                </span>
                <p
                  className="text-white/85 text-xs leading-snug"
                  style={{ opacity: mobileActive === i ? 1 : 0, transition: 'opacity 0.3s ease 0.2s', maxHeight: mobileActive === i ? '80px' : '0', overflow: 'hidden' }}
                >
                  {room.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop accordion — hover to expand */}
        <div className="hidden lg:flex gap-2 h-[480px]">
          {ROOMS.map((room, i) => (
            <div
              key={i}
              onMouseEnter={() => setActive(i)}
              style={{ flex: active === i ? '5 1 0%' : '0.4 1 0%', transition: 'flex 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)', willChange: 'flex' }}
              className="relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={room.img}
                alt={room.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Base gradient — always visible */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 50%, transparent 100%)' }}
              />
              {/* Caption — fades in after panel expands */}
              <div
                className="absolute inset-0 flex flex-col justify-end"
                style={{
                  opacity: active === i ? 1 : 0,
                  transition: active === i
                    ? 'opacity 350ms ease 420ms'
                    : 'opacity 150ms ease 0ms',
                }}
              >
                <div className="px-6 pb-12">
                  <span className="inline-block bg-[#e67424] text-white text-sm font-bold px-4 py-1.5 rounded-md mb-2">
                    {room.title}
                  </span>
                  <p className="text-white/90 text-sm leading-relaxed max-w-xs">
                    {room.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>



      </div>
    </section>
  )
}

