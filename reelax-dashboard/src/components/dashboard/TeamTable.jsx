import React from 'react'
import MiniBarChart from './MiniBarChart'
import { STATUS_STYLES, ROLE_STYLES, AVATAR_COLORS } from '../../utils/data'
import { filterRows, paginate, getInitials } from '../../utils/helpers'

const PER_PAGE = 5
const FILTERS  = ['All', 'Active', 'Inactive', 'Pending', 'Admin', 'Editor', 'Viewer']

export default function TeamTable({ rows, search, filter, page, onPageChange, onFilterChange, onEdit }) {
  const filtered = filterRows(rows, search, filter)
  const pages    = Math.ceil(filtered.length / PER_PAGE)
  const visible  = paginate(filtered, page, PER_PAGE)

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`filter-chip ${filter === f ? 'active' : ''}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-1">
        <table className="w-full border-collapse min-w-[640px]">
          <thead>
            <tr>
              {['Member', 'Role', 'Status', 'Revenue', 'Sessions', 'Trend', 'Action'].map(h => (
                <th
                  key={h}
                  className={`text-[11px] font-semibold text-gray-400 uppercase tracking-[0.8px] pb-3 border-b border-gray-100 text-left px-3 first:pl-1 last:pr-1 ${h === 'Action' ? 'text-right' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10 text-[13px] text-gray-400">
                  No results found for "{search}"
                </td>
              </tr>
            ) : (
              visible.map((row, i) => {
                const ss = STATUS_STYLES[row.status] ?? { bg: 'bg-gray-100', text: 'text-gray-600' }
                const rs = ROLE_STYLES[row.role]     ?? { bg: 'bg-gray-100', text: 'text-gray-600' }
                const av = AVATAR_COLORS[i % AVATAR_COLORS.length]

                return (
                  <tr key={i} className="group hover:bg-sand-50 transition-colors duration-100">
                    {/* Member */}
                    <td className="py-3 px-3 pl-1">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0"
                          style={{ background: av }}
                        >
                          {getInitials(row.name)}
                        </div>
                        <div>
                          <p className="text-[13px] font-medium text-navy">{row.name}</p>
                          <p className="text-[11px] text-gray-400">{row.role.toLowerCase()}@reelax.io</p>
                        </div>
                      </div>
                    </td>
                    {/* Role */}
                    <td className="py-3 px-3">
                      <span className={`tag ${rs.bg} ${rs.text}`}>{row.role}</span>
                    </td>
                    {/* Status */}
                    <td className="py-3 px-3">
                      <span className={`tag ${ss.bg} ${ss.text}`}>{row.status}</span>
                    </td>
                    {/* Revenue */}
                    <td className="py-3 px-3 font-medium text-[13px] text-navy">{row.revenue}</td>
                    {/* Sessions */}
                    <td className="py-3 px-3 text-[13px] text-gray-500">{row.sessions}</td>
                    {/* Trend */}
                    <td className="py-3 px-3">
                      <MiniBarChart values={row.trend} />
                    </td>
                    {/* Action */}
                    <td className="py-3 px-3 pr-1 text-right">
                      <button
                        className="btn btn-outline btn-sm opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                        onClick={() => onEdit(row.name)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-2">
          <p className="text-[12px] text-gray-400">
            Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length} members
          </p>
          <div className="flex items-center gap-1.5">
            <button
              className="w-8 h-8 rounded-md border border-gray-200 bg-sand-50 text-gray-500 text-[13px] hover:border-brand-500 hover:text-brand-500 hover:bg-white transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => onPageChange(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              ‹
            </button>
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                onClick={() => onPageChange(i + 1)}
                className={`w-8 h-8 rounded-md border text-[12px] font-medium transition-all duration-150 ${
                  page === i + 1
                    ? 'bg-navy text-white border-navy'
                    : 'border-gray-200 bg-sand-50 text-gray-500 hover:border-brand-500 hover:text-brand-500 hover:bg-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="w-8 h-8 rounded-md border border-gray-200 bg-sand-50 text-gray-500 text-[13px] hover:border-brand-500 hover:text-brand-500 hover:bg-white transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => onPageChange(p => Math.min(pages, p + 1))}
              disabled={page === pages}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
