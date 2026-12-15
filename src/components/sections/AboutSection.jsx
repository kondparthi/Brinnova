import { Link } from 'react-router-dom'

export default function AboutSection() {
  return (
    <section className="bg-[#EBF4FC] py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top two-column text row */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 mb-12">

          {/* Left — badge + heading + CTA */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-full w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0368a4]" />
              About Us
            </span>

            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              Healing Beyond<br />Treatment
            </h2>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 bg-[#e67424] hover:bg-[#c45e15] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors w-fit"
            >
              Know More
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <i className="fas fa-arrow-right text-[11px]" />
              </span>
            </Link>
          </div>

          {/* Right — description paragraphs */}
          <div className="lg:w-2/3 flex flex-col gap-5 text-gray-600 text-sm leading-relaxed lg:pt-10">
            <p>
              Brinnova stands as the best rehabilitation centre in Hyderabad, dedicated to providing
              advanced transitional care in a calm, pollution-free, and soothing environment. Our facility
              supports patients recovering from cancer treatments, neurological conditions, polytrauma,
              cardiovascular issues, and other complex medical conditions.
            </p>
            <p>
              At Brinnova, our rehabilitation services have a deeply personal approach to healing. From the
              homely atmosphere created with a state-of-the-art 150+ bed transitional care centre to specialised
              physiotherapy services that restore mobility and function, we support recovery across a 65,000 sq.
              ft. built-up area in Banjara Hills and HITEC City, with expanding presence in Indore and Bhubaneswar.
            </p>
          </div>
        </div>

        {/* YouTube embed — full width */}
        <div className="w-full rounded-2xl overflow-hidden shadow-lg aspect-video">
          <iframe
            src="https://www.youtube.com/embed/bzaZas8R_j4"
            title="Brinnova - We Help You Heal"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>

      </div>
    </section>
  )
}
