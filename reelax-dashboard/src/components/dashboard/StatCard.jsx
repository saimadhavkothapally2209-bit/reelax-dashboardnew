import React from 'react'

/**
 * StatCard — displays a single KPI metric with change indicator.
 *
 * @param {string}            title
 * @param {string}            value
 * @param {number}            change
 * @param {'positive'|'negative'} changeType
 * @param {string}            icon
 * @param {string}            iconBg   - Tailwind bg class
 */
export default function StatCard({ title, value, change, changeType, icon, iconBg }) {
  const isUp = changeType === 'positive'

  return (
    <div className="card p-5 flex flex-col justify-between gap-4 cursor-default">
      {/* Top row */}
      <div className="flex items-start justify-between">
        <p className="text-[12px] font-medium text-gray-500 tracking-[0.2px]">{title}</p>
        <div className={`w-9 h-9 rounded-[9px] ${iconBg} flex items-center justify-center text-[15px]`}>
          {icon}
        </div>
      </div>

      {/* Bottom */}
      <div>
        <h3 className="font-heading font-bold text-[26px] text-navy tracking-tight mb-2">
          {value}
        </h3>
        <div className="flex items-center gap-1.5">
          <span
            className={`badge ${isUp ? 'badge-up' : 'badge-down'}`}
          >
            {isUp ? '↑' : '↓'} {change}%
          </span>
          <span className="text-[11px] text-gray-400">vs last month</span>
        </div>
      </div>
    </div>
  )
}
