import React from 'react'

/**
 * MiniBarChart — tiny inline bar sparkline for table trend column.
 */
export default function MiniBarChart({ values = [] }) {
  const max = Math.max(...values, 1)
  return (
    <div
      className="flex items-end gap-[2px]"
      style={{ height: 32 }}
      aria-hidden="true"
    >
      {values.map((v, i) => (
        <div
          key={i}
          className="w-1.5 rounded-[2px] transition-opacity duration-150 hover:opacity-100"
          style={{
            height:  `${(v / max) * 100}%`,
            background: i === values.length - 1 ? '#0c0f1a' : '#d4a853',
            opacity: i === values.length - 1 ? 1 : 0.5,
            minHeight: 3,
          }}
        />
      ))}
    </div>
  )
}
