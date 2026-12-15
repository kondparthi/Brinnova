export default function SectionHeader({ eyebrow, title, desc, centre = true, light = false, className = '' }) {
  return (
    <div className={`mb-12 ${centre ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#e67424] mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-extrabold leading-tight ${light ? 'text-white' : 'text-[#1a2332]'}`}>
        {title}
      </h2>
      <div className={`mt-4 h-1 w-16 bg-gradient-to-r from-[#0368a4] to-[#e67424] rounded-full ${centre ? 'mx-auto' : ''}`} />
      {desc && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed ${centre ? 'mx-auto' : ''} ${light ? 'text-blue-100' : 'text-gray-500'}`}>
          {desc}
        </p>
      )}
    </div>
  )
}
