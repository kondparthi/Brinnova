export default function GoogleRating({ stars = 4.6, reviews = '12,280+', className = '' }) {
  const full  = Math.floor(stars)
  const half  = stars - full >= 0.4
  const empty = 5 - full - (half ? 1 : 0)

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="h-9 px-3 rounded-full bg-white shadow-md flex items-center justify-center shrink-0">
        <img
          src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg"
          alt="Google"
          className="h-5 w-auto"
          loading="lazy"
        />
      </div>
      <div>
        <div className="flex items-center gap-0.5 text-yellow-400 text-sm">
          {Array.from({ length: full }).map((_, i) => <i key={i} className="fas fa-star" />)}
          {half && <i className="fas fa-star-half-alt" />}
          {Array.from({ length: empty }).map((_, i) => <i key={i} className="far fa-star" />)}
          <span className="ml-1.5 font-bold text-gray-800">{stars}</span>
        </div>
        <p className="text-xs text-gray-500">{reviews} Google reviews</p>
      </div>
    </div>
  )
}
