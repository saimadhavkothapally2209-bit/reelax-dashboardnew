import React, { useState } from 'react'
import LayoutWrapper from './components/layout/LayoutWrapper'
import Header        from './components/layout/Header'
import Sidebar       from './components/layout/Sidebar'
import StatCard      from './components/dashboard/StatCard'
import TeamTable     from './components/dashboard/TeamTable'
import AnalyticsPanel from './components/dashboard/AnalyticsPanel'
import HistoryPanel  from './components/dashboard/HistoryPanel'
import Tabs          from './components/dashboard/Tabs'
import AddMemberModal from './components/dashboard/AddMemberModal'
import Toast         from './components/common/Toast'
import { STAT_CARDS, INITIAL_ROWS } from './utils/data'

export default function App() {
  // ── Layout state ──────────────────────────────────────────
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen,       setMobileOpen]       = useState(false)
  const [activeNav,        setActiveNav]         = useState('dashboard')

  // ── Content state ─────────────────────────────────────────
  const [activeTab,  setActiveTab]  = useState('overview')
  const [search,     setSearch]     = useState('')
  const [filter,     setFilter]     = useState('All')
  const [page,       setPage]       = useState(1)
  const [showModal,  setShowModal]  = useState(false)
  const [toast,      setToast]      = useState(null)
  const [rows,       setRows]       = useState(INITIAL_ROWS)

  // ── Helpers ───────────────────────────────────────────────
  const showToast = msg => {
    setToast(msg)
    setTimeout(() => setToast(null), 2800)
  }

  const handleAddMember = form => {
    const newRow = {
      name:     form.name  || 'New Member',
      role:     form.role,
      status:   form.status,
      revenue:  '₹0',
      sessions: 0,
      trend:    [1, 1, 1, 1, 1, 1, 1],
    }
    setRows(prev => [newRow, ...prev])
    setShowModal(false)
    showToast(`✓ ${form.name || 'Member'} added successfully`)
  }

  const handleTabChange = tab => {
    setActiveTab(tab)
    setPage(1)
  }

  const handleFilterChange = f => {
    setFilter(f)
    setPage(1)
  }

  const handleSearchChange = q => {
    setSearch(q)
    setPage(1)
  }

  return (
    <LayoutWrapper>
      {/* ── Sidebar ── */}
      <Sidebar
        activeNav={activeNav}
        onNavChange={id => { setActiveNav(id); setMobileOpen(false) }}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* ── Main panel ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <Header
          title={activeNav.charAt(0).toUpperCase() + activeNav.slice(1)}
          search={search}
          onSearchChange={handleSearchChange}
          onToggleSidebar={() => {
            setSidebarCollapsed(c => !c)
            setMobileOpen(m => !m)
          }}
        />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-7">
          {/* Page header */}
          <div className="mb-6">
            <h1 className="font-heading font-bold text-2xl text-navy mb-1 tracking-tight">
              Good morning, Rahul 👋
            </h1>
            <p className="text-sm text-gray-500">
              Here's what's happening with your platform today.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
            {STAT_CARDS.map((card, i) => (
              <StatCard key={i} {...card} />
            ))}
          </div>

          {/* Main section */}
          <div className="card p-6">
            {/* Section header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading font-semibold text-[15px] text-navy">
                Team Performance
              </h2>
              <div className="flex gap-2">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => showToast('📥 Report exported!')}
                >
                  Export
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setShowModal(true)}
                >
                  + Add Member
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-100 mb-5">
              <Tabs activeTab={activeTab} onTabChange={handleTabChange} />
            </div>

            {/* Tab content */}
            {activeTab === 'overview' && (
              <TeamTable
                rows={rows}
                search={search}
                filter={filter}
                page={page}
                onPageChange={setPage}
                onFilterChange={handleFilterChange}
                onEdit={name => showToast(`✏️ Editing ${name}`)}
              />
            )}
            {activeTab === 'analytics' && <AnalyticsPanel />}
            {activeTab === 'history'   && <HistoryPanel />}
          </div>
        </main>
      </div>

      {/* ── Modals & Toasts ── */}
      {showModal && (
        <AddMemberModal
          onClose={() => setShowModal(false)}
          onSave={handleAddMember}
        />
      )}
      {toast && <Toast message={toast} />}
    </LayoutWrapper>
  )
}
