import React from 'react'

const VARIANT_CLASSES = {
  up:   'badge-up',
  down: 'badge-down',
  neu:  'badge-neu',
  warn: 'badge-warn',
  info: 'badge-info',
}

/**
 * Badge — small pill for numeric deltas, statuses, etc.
 *
 * @param {string}  variant  - 'up' | 'down' | 'neu' | 'warn' | 'info'
 * @param {string}  children - label text
 * @param {string}  className - extra classes
 */
export default function Badge({ variant = 'neu', className = '', children }) {
  return (
    <span className={`badge ${VARIANT_CLASSES[variant] ?? ''} ${className}`}>
      {children}
    </span>
  )
}
