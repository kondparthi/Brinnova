const STAFF_GROUPS = [
  {
    icon: 'fas fa-user-md',
    title: 'Doctors',
    items: [
      'Primary Care Doctors',
      'Critical Care Specialists',
      'Consulting Specialists',
    ],
  },
  {
    icon: 'fas fa-user-nurse',
    title: 'Nurses',
    items: [
      'Intensive Care Nurses',
      'Rehabilitation Nurses',
    ],
  },
  {
    icon: 'fas fa-hands-helping',
    title: 'Rehab Therapists',
    items: [
      'Physiotherapists',
      'Speech & Language Therapists',
      'Occupational Therapists',
      'Respiratory Therapists',
      'Clinical Psychologists',
      'Nutrition Specialists',
    ],
  },
  {
    icon: 'fas fa-child',
    title: 'Paediatric Therapists',
    items: [
      'Paediatric Physio',
      'Early Intervention',
      'Behavioral Therapists',
      'Special Educators',
    ],
  },
]

export default function StaffSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              Our Team
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              A Multidisciplinary Team<br />Dedicated to Healing
            </h2>
          </div>
          <p className="max-w-sm text-gray-500 text-sm leading-relaxed lg:pb-1">
            A multidisciplinary team of highly trained specialists working together to deliver personalised, evidence-based care for every patient.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STAFF_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex items-start gap-5 bg-[#EBF4FC] hover:bg-[#D6EAF8] border border-[#D0E8F5] rounded-2xl p-6 transition-colors duration-200"
            >
              {/* Icon */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-[#0A3E6B] flex items-center justify-center">
                <i className={`${group.icon} text-white text-xl`} />
              </div>

              {/* Content */}
              <div className="min-w-0">
                <h3 className="font-extrabold text-gray-900 text-base mb-3 leading-snug">
                  {group.title}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#0368a4] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
