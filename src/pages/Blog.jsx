import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import { posts as POSTS } from '../data/blog'

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Rehabilitation &amp; Recovery Blog | Brinnova</title>
        <meta name="description" content="Expert articles on rehabilitation, transitional care, stroke recovery, physiotherapy and patient education by the Brinnova clinical team." />
        <link rel="canonical" href="https://www.brinnovacare.com/blog" />
        <meta property="og:title" content="Rehabilitation & Recovery Blog | Brinnova" />
        <meta property="og:description" content="Expert articles on rehabilitation, transitional care, stroke recovery, physiotherapy and patient education by the Brinnova clinical team." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.brinnovacare.com/blog" />
        <meta property="og:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rehabilitation & Recovery Blog | Brinnova" />
        <meta name="twitter:description" content="Expert articles on rehabilitation, transitional care, stroke recovery, physiotherapy and patient education by the Brinnova clinical team." />
        <meta name="twitter:image" content="https://www.brinnovacare.com/assets/img/og-image.jpg" />
      </Helmet>

      <PageHero
        eyebrow="Health &amp; Recovery Blog"
        title="Expert Insights on Rehabilitation &amp; Recovery"
        subtitle="Evidence-based articles by our clinical team to help patients and families understand, prepare for, and accelerate recovery."
        crumbs={[{ label: 'Blog' }]}
      />

      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" data-reveal>
            {POSTS.map((post, i) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} data-delay={i * 80}
                className="group block bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="h-52 bg-gradient-to-br from-[#e8f4fc] to-[#d0e8f7] overflow-hidden">
                  <img src={post.img} alt={post.title} loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-[#0368a4] bg-[#e8f4fc] px-2.5 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h2 className="font-bold text-[#1a2332] text-sm leading-snug mb-2 group-hover:text-[#0368a4] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{post.date}</span>
                    <span className="font-semibold text-[#0368a4] group-hover:gap-2 flex items-center gap-1 transition-all">
                      Read More <i className="fas fa-arrow-right text-[10px]" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
