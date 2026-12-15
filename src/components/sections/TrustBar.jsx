const ITEMS = [
  { icon: 'fas fa-bed', label: '200+ Dedicated inpatient rehabilitation beds' },
  { icon: 'fas fa-users', label: 'Client-to-staff ratio of 1:6' },
  { icon: 'fas fa-running', label: '360,000+ therapy hours delivered' },
  { icon: 'fas fa-clock', label: 'Average 3 therapy hours per patient, per day' },
]

export default function TrustBar() {
  return (
    <div className="bg-[#0368a4] py-5">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
          {ITEMS.map((item) => (
            <div key={item.label} className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <i className={`${item.icon} text-white text-sm`} />
              </div>
              <span className="text-white font-semibold text-sm md:text-[15px] leading-tight max-w-[18rem]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
