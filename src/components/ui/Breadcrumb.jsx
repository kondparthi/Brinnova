import { Link } from 'react-router-dom'

export default function Breadcrumb({ crumbs }) {
  // crumbs: [{ label, to? }, ...]  — last item has no `to`
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      <Link to="/" className="text-blue-200 hover:text-white transition-colors">Home</Link>
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-2">
          <i className="fas fa-chevron-right text-[10px] text-blue-300" />
          {crumb.to ? (
            <Link to={crumb.to} className="text-blue-200 hover:text-white transition-colors">{crumb.label}</Link>
          ) : (
            <span className="text-white font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
