import React from 'react'

/**
 * Toast — brief success/info notification shown at the bottom-right.
 */
export default function Toast({ message }) {
  return (
    <div role="status" aria-live="polite" className="toast">
      <span>{message}</span>
    </div>
  )
}
