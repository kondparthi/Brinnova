import { useState, useEffect, useCallback } from 'react'

const TABS = [
  { id: 'all',         label: 'All',          icon: 'fas fa-list' },
  { id: 'appointment', label: 'Appointments',  icon: 'fas fa-calendar-check' },
  { id: 'callback',    label: 'Call Backs',    icon: 'fas fa-phone-alt' },
]

function LoginScreen({ onLogin }) {
  const [token, setToken]   = useState('')
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!token.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/submissions?limit=1', {
        headers: { Authorization: `Bearer ${token.trim()}` },
      })
      if (res.ok) {
        sessionStorage.setItem('brinnova_admin_token', token.trim())
        onLogin(token.trim())
      } else {
        setError('Invalid password. Please try again.')
      }
    } catch {
      setError('Could not connect to the server.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0368a4] to-[#024f7e] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8">
        <div className="flex items-center gap-3 mb-6">
          <img src="/assets/img/logo.png" alt="Brinnova" className="h-10 object-contain" />
        </div>
        <h1 className="text-xl font-extrabold text-gray-900 mb-1">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 mb-6">Enter your admin password to view submissions.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Admin Password</label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0368a4]"
              autoFocus
            />
          </div>
          {error && (
            <p className="text-xs text-red-500 flex items-center gap-1.5">
              <i className="fas fa-exclamation-circle" /> {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#0368a4] hover:bg-[#024f7e] text-white font-bold rounded-lg transition-colors text-sm disabled:opacity-60"
          >
            {loading ? 'Verifying…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-gray-100">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <i className={`${icon} text-white text-lg`} />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500 font-medium">{label}</p>
      </div>
    </div>
  )
}

function SubmissionsTable({ rows, loading }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-10 h-10 border-4 border-blue-100 border-t-[#0368a4] rounded-full animate-spin" />
      </div>
    )
  }

  if (!rows.length) {
    return (
      <div className="text-center py-16 text-gray-400">
        <i className="fas fa-inbox text-4xl mb-3 block" />
        <p className="text-sm font-medium">No submissions yet.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">#</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Type</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Name</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Phone</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Service</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Centre</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Pref. Date</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Message</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Submitted</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id} className={`border-b border-gray-50 hover:bg-blue-50/40 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/40'}`}>
              <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.id}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                  row.type === 'appointment' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  <i className={`${row.type === 'appointment' ? 'fas fa-calendar-check' : 'fas fa-phone-alt'} text-[10px]`} />
                  {row.type === 'appointment' ? 'Appointment' : 'Call Back'}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">{row.name || '—'}</td>
              <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                {row.phone ? (
                  <a href={`tel:${row.phone}`} className="text-[#0368a4] hover:underline">{row.phone}</a>
                ) : '—'}
              </td>
              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.service || '—'}</td>
              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.centre || '—'}</td>
              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.date_pref || '—'}</td>
              <td className="px-4 py-3 text-gray-500 max-w-[180px] truncate" title={row.message}>{row.message || '—'}</td>
              <td className="px-4 py-3 text-gray-400 whitespace-nowrap text-xs">{row.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function exportCSV(rows) {
  const headers = ['ID', 'Type', 'Name', 'Phone', 'Service', 'Centre', 'Date Pref', 'Message', 'Submitted']
  const lines = [
    headers.join(','),
    ...rows.map((r) => [
      r.id, r.type,
      `"${(r.name || '').replace(/"/g, '""')}"`,
      `"${(r.phone || '').replace(/"/g, '""')}"`,
      `"${(r.service || '').replace(/"/g, '""')}"`,
      `"${(r.centre || '').replace(/"/g, '""')}"`,
      `"${(r.date_pref || '').replace(/"/g, '""')}"`,
      `"${(r.message || '').replace(/"/g, '""')}"`,
      r.created_at,
    ].join(',')),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `brinnova-submissions-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}

export default function AdminDashboard() {
  const [token, setToken] = useState(() => sessionStorage.getItem('brinnova_admin_token') || '')
  const [activeTab, setActiveTab] = useState('all')
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(null)

  const fetchData = useCallback(async (tok = token, type = activeTab) => {
    if (!tok) return
    setLoading(true)
    try {
      const params = new URLSearchParams({ limit: 500 })
      if (type !== 'all') params.set('type', type)
      const res = await fetch(`/api/admin/submissions?${params}`, {
        headers: { Authorization: `Bearer ${tok}` },
      })
      if (res.ok) {
        const json = await res.json()
        setData(json.data)
        setTotal(json.total)
        setLastRefresh(new Date())
      }
    } catch { /* handled by empty state */ }
    setLoading(false)
  }, [token, activeTab])

  useEffect(() => {
    if (token) fetchData(token, activeTab)
  }, [token, activeTab])

  const handleLogout = () => {
    sessionStorage.removeItem('brinnova_admin_token')
    setToken('')
    setData([])
  }

  if (!token) {
    return <LoginScreen onLogin={(t) => { setToken(t); fetchData(t, activeTab) }} />
  }

  const appointments = data.filter((r) => r.type === 'appointment')
  const callbacks    = data.filter((r) => r.type === 'callback')
  const displayed    = activeTab === 'all' ? data : activeTab === 'appointment' ? appointments : callbacks

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#0c1f35] via-[#0b2d52] to-[#0368a4] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/img/logo.png" alt="Brinnova" className="h-8 object-contain brightness-0 invert" />
          <span className="text-white font-bold text-sm hidden sm:block">Admin Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          {lastRefresh && (
            <span className="text-white/50 text-xs hidden sm:block">
              Updated {lastRefresh.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={() => fetchData(token, activeTab)}
            className="flex items-center gap-2 text-xs text-white/80 hover:text-white border border-white/20 px-3 py-2 rounded-lg transition-colors"
          >
            <i className="fas fa-sync-alt" /> Refresh
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-white/80 hover:text-white border border-white/20 px-3 py-2 rounded-lg transition-colors"
          >
            <i className="fas fa-sign-out-alt" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <StatCard icon="fas fa-inbox" label="Total Submissions" value={total} color="bg-[#0368a4]" />
          <StatCard icon="fas fa-calendar-check" label="Appointments" value={appointments.length || (activeTab !== 'all' ? data.length : 0)} color="bg-[#0A3E6B]" />
          <StatCard icon="fas fa-phone-alt" label="Call Backs" value={callbacks.length || 0} color="bg-[#e67424]" />
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Tabs + Export */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3 gap-4 flex-wrap">
            <div className="flex gap-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#0368a4] text-white'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <i className={`${tab.icon} text-xs`} />
                  {tab.label}
                  {tab.id === 'all' && total > 0 && (
                    <span className="ml-1 bg-white/20 text-xs px-1.5 py-0.5 rounded-full">{total}</span>
                  )}
                  {tab.id === 'appointment' && appointments.length > 0 && activeTab !== 'all' && (
                    <span className="ml-1 bg-white/20 text-xs px-1.5 py-0.5 rounded-full">{appointments.length}</span>
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => exportCSV(displayed)}
              disabled={!displayed.length}
              className="flex items-center gap-2 text-sm font-semibold text-[#0368a4] hover:text-[#024f7e] border border-[#0368a4]/30 hover:border-[#0368a4] px-4 py-2 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-default"
            >
              <i className="fas fa-download text-xs" /> Export CSV
            </button>
          </div>

          {/* Table */}
          <SubmissionsTable rows={displayed} loading={loading} />

          {/* Footer */}
          {displayed.length > 0 && (
            <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400 flex items-center justify-between">
              <span>Showing {displayed.length} record{displayed.length !== 1 ? 's' : ''}</span>
              <span>Most recent first</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
