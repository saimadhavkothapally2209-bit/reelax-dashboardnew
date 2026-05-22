import React from 'react'
import { HISTORY_LOG } from '../../utils/data'

export default function HistoryPanel() {
  return (
    <div>
      {HISTORY_LOG.map((entry, i) => (
        <div
          key={i}
          className={`flex items-start gap-3.5 py-4 ${i < HISTORY_LOG.length - 1 ? 'border-b border-gray-100' : ''}`}
        >
          {/* Icon bubble */}
          <div className={`w-9 h-9 rounded-lg ${entry.bg} flex items-center justify-center text-base flex-shrink-0`}>
            {entry.icon}
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-[13px] text-navy mb-0.5">{entry.action}</p>
            <p className="text-[11px] text-gray-400">{entry.date}</p>
          </div>

          {/* Badge */}
          <span className={`badge ${entry.bg} ${entry.color} flex-shrink-0`}>Log</span>
        </div>
      ))}
    </div>
  )
}
