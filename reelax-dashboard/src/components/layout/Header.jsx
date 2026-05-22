import React from 'react'
import SearchBar from '../common/SearchBar'

export default function Header({ title, search, onSearchChange, onToggleSidebar }) {
  return (
    <header className="flex items-center gap-4 h-[60px] px-6 bg-white border-b border-gray-100 flex-shrink-0">
      {/* Hamburger / collapse toggle */}
      <button
        onClick={onToggleSidebar}
        className="w-9 h-9 rounded-lg border border-gray-200 bg-sand-50 flex items-center justify-center text-gray-500 hover:border-brand-500 hover:text-brand-500 hover:bg-white transition-all duration-200 flex-shrink-0"
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      {/* Page title */}
      <h1 className="font-heading font-semibold text-[17px] text-navy flex-1 tracking-tight">
        {title}
      </h1>

      {/* Search */}
      <SearchBar value={search} onChange={onSearchChange} />

      {/* Notification bell */}
      <button
        className="relative w-9 h-9 rounded-lg border border-gray-200 bg-sand-50 flex items-center justify-center text-gray-500 hover:border-brand-500 hover:text-brand-500 hover:bg-white transition-all duration-200"
        aria-label="Notifications"
      >
        🔔
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-white" />
      </button>

      {/* Help */}
      <button
        className="w-9 h-9 rounded-lg border border-gray-200 bg-sand-50 flex items-center justify-center text-gray-500 hover:border-brand-500 hover:text-brand-500 hover:bg-white transition-all duration-200"
        aria-label="Help"
      >
        ❓
      </button>
    </header>
  )
}
