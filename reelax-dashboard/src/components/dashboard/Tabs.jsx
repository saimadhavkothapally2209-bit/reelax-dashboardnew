import React from 'react'

const TABS = [
  { id: 'overview',  label: 'Overview'  },
  { id: 'analytics', label: 'Analytics' },
  { id: 'history',   label: 'History'   },
]

/**
 * Tabs — border-bottom style tab switcher.
 * Parent owns state; passes activeTab + onTabChange down.
 */
export default function Tabs({ activeTab, onTabChange }) {
  return (
    <div className="flex items-center" role="tablist">
      {TABS.map(tab => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
