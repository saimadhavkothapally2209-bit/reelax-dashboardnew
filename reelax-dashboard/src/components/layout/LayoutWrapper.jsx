import React from 'react'

/**
 * LayoutWrapper — the outermost flex shell.
 * Sidebar + Main panel sit side-by-side inside this.
 */
export default function LayoutWrapper({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-sand">
      {children}
    </div>
  )
}
