import { Helmet } from 'react-helmet-async'
import { useParams, Link, Navigate } from 'react-router-dom'
import { posts } from '../data/blog'
import CTABanner from '../components/sections/CTABanner'

export default function BlogSingle() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) return <Navigate to="/404" replace />

  return (
    <>
      <Helmet>
        <title>{post.title} | Brinnova Blog</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://www.brinnovacare.com/blog/${post.slug}`} />
        <meta property="og:title" content={`${post.title} | Brinnova Blog`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.brinnovacare.com/blog/${post.slug}`} />
        <meta property="og:image" content={`https://www.brinnovacare.com${post.img}`} />
        <meta property="og:site_name" content="Brinnova" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} | Brinnova Blog`} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={`https://www.brinnovacare.com${post.img}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": post.title,
          "description": post.excerpt,
          "image": `https://www.brinnovacare.com${post.img}`,
          "datePublished": post.date,
          "author": { "@type": "Organization", "name": "Brinnova Clinical Team" },
          "publisher": {
            "@type": "Organization",
            "name": "Brinnova",
            "logo": { "@type": "ImageObject", "url": "https://www.brinnovacare.com/assets/img/logo.png" }
          },
          "mainEntityOfPage": `https://www.brinnovacare.com/blog/${post.slug}`
        })}</script>
      </Helmet>

      {/* Article hero */}
      <div className="bg-gradient-to-br from-[#0c1f35] to-[#0368a4] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <Link to="/blog" className="text-blue-200 hover:text-white text-sm flex items-center gap-2 mb-6">
            <i className="fas fa-arrow-left" /> Back to Blog
          </Link>
          <span className="text-xs font-bold tracking-widest uppercase text-[#e67424] bg-[#e67424]/10 border border-[#e67424]/30 px-3 py-1.5 rounded-full mb-4 inline-block">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mt-3 mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-blue-200 text-sm">
            <span><i className="fas fa-calendar-alt mr-1.5 text-[#e67424]" />{post.date}</span>
            <span><i className="fas fa-clock mr-1.5 text-[#e67424]" />{post.readTime}</span>
          </div>
        </div>
      </div>

      {/* Hero image */}
      <div className="bg-[#e8f4fc] h-64 md:h-80 overflow-hidden">
        <img
          src={post.img}
          alt={post.title}
          onError={(e) => { e.currentTarget.style.display = 'none' }}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article body */}
      <section className="py-5 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-lg text-gray-600 italic leading-relaxed mb-8 border-l-4 border-[#0368a4] pl-5">
            {post.excerpt}
          </p>
          <div className="space-y-5 text-gray-700 leading-relaxed">
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Author / CTA row */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#e8f4fc] flex items-center justify-center">
                <i className="fas fa-user-md text-[#0368a4]" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-700">Brinnova Clinical Team</p>
                <p className="text-xs text-gray-400">{post.date}</p>
              </div>
            </div>
            <Link to="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0368a4] hover:text-[#024f7e]">
              <i className="fas fa-arrow-left text-xs" /> More Articles
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}

