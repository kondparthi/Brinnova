const ITEMS = [
  'Bridging You Back to Life',
  'Where Recovery Feels Like Home',
  'Here For Every Step',
  'Your Recovery, Our Commitment',
]

// Duplicate enough times to fill wide screens seamlessly
const REPEATED = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS]

export default function MarqueeStrip() {
  return (
    <div className="bg-[#1767B4] py-4 overflow-hidden">
      <div
        className="flex items-center gap-12 whitespace-nowrap"
        style={{
          animation: 'marquee 28s linear infinite',
          width: 'max-content',
        }}
      >
        {REPEATED.map((text, i) => (
          <span key={i} className="inline-flex items-center gap-4 text-white text-base font-medium tracking-wide shrink-0">
            <span className="text-white/60 text-lg">✳</span>
            {text}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
