import React from 'react'
import { SKILL_DATA, CHANNEL_DATA, WEEKLY_SESSIONS, WEEK_LABELS } from '../../utils/data'

function ProgressRow({ label, pct, color, labelWidth = 'w-24' }) {
  return (
    <div className="flex items-center gap-3 mb-4 last:mb-0">
      <span className={`text-[12.5px] text-navy ${labelWidth} flex-shrink-0`}>{label}</span>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="text-[12px] font-semibold text-gray-400 w-9 text-right">{pct}%</span>
    </div>
  )
}

function SparkBar({ values, labels }) {
  const max = Math.max(...values, 1)
  return (
    <div className="mt-4">
      <div className="flex items-end gap-1.5" style={{ height: 52 }}>
        {values.map((v, i) => (
          <div
            key={i}
            className="flex-1 rounded-[2px] transition-opacity duration-200 hover:opacity-100"
            style={{
              height:     `${(v / max) * 100}%`,
              background: '#d4a853',
              opacity:    0.4 + (i / values.length) * 0.6,
              minHeight:  4,
            }}
          />
        ))}
      </div>
      <div className="flex justify-between mt-1.5">
        {labels.map(d => (
          <span key={d} className="text-[10px] text-gray-400">{d}</span>
        ))}
      </div>
    </div>
  )
}

export default function AnalyticsPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Skill breakdown */}
      <div>
        <h3 className="text-[13px] font-semibold text-navy mb-5">Skill Breakdown</h3>
        {SKILL_DATA.map((s, i) => (
          <ProgressRow
            key={s.label}
            label={s.label}
            pct={s.pct}
            color={i % 2 === 0 ? '#d4a853' : '#2dd4bf'}
          />
        ))}
      </div>

      {/* Traffic sources + sparkline */}
      <div>
        <h3 className="text-[13px] font-semibold text-navy mb-5">Traffic Sources</h3>
        {CHANNEL_DATA.map(c => (
          <ProgressRow
            key={c.label}
            label={c.label}
            pct={c.pct}
            color={c.color}
            labelWidth="w-32"
          />
        ))}

        {/* Weekly sparkline */}
        <div className="mt-6 p-4 bg-sand rounded-xl">
          <p className="text-[11px] text-gray-400 mb-1">Weekly Sessions — last 7 days</p>
          <SparkBar values={WEEKLY_SESSIONS} labels={WEEK_LABELS} />
        </div>
      </div>
    </div>
  )
}
