import React from 'react'
import { NAV_SECTIONS } from '../../utils/data'

export default function Sidebar({
  activeNav,
  onNavChange,
  collapsed,
  mobileOpen,
  onMobileClose,
}) {
  const show = !collapsed

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={[
          'flex flex-col bg-navy h-full z-50 transition-all duration-300 overflow-hidden flex-shrink-0',
          // Desktop collapse
          collapsed ? 'w-16' : 'w-60',
          // Mobile: hidden by default, slide in when open
          'max-md:fixed max-md:left-0 max-md:top-0',
          mobileOpen ? 'max-md:w-60' : 'max-md:w-0',
        ].join(' ')}
      >
        {/* Logo */}
        <div className="px-5 py-7 border-b border-white/[0.07] flex-shrink-0">
          {show ? (
            <span className="font-heading font-extrabold text-[22px] text-white tracking-tight whitespace-nowrap">
              Re<span className="text-brand-500">elax</span>
            </span>
          ) : (
            <span className="font-heading font-extrabold text-[20px] text-brand-500">
              R
            </span>
          )}
        </div>

        {/* Nav sections */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          {NAV_SECTIONS.map(sec => (
            <div key={sec.section} className="mb-2">
              {show && (
                <p className="text-[10px] font-medium tracking-[1.5px] text-white/30 uppercase px-2 mb-2 mt-4 first:mt-0">
                  {sec.section}
                </p>
              )}
              {sec.items.map(item => (
                <button
                  key={item.id}
                  onClick={() => onNavChange(item.id)}
                  className={`nav-item w-full text-left ${activeNav === item.id ? 'active' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="text-base leading-none min-w-[20px] text-center">
                    {item.icon}
                  </span>
                  {show && (
                    <>
                      <span className="flex-1 text-[13.5px]">{item.label}</span>
                      {item.count && (
                        <span className="text-[10px] font-semibold bg-brand-500/20 text-brand-500 px-2 py-0.5 rounded-full">
                          {item.count}
                        </span>
                      )}
                    </>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div className="px-3 pb-5 pt-3 border-t border-white/[0.07] flex-shrink-0">
          <div className={`flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-white/[0.06] cursor-pointer transition-colors duration-200 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 min-w-[32px] rounded-full bg-gradient-to-br from-brand-500 to-brand-dark flex items-center justify-center text-[11px] font-bold text-white">
              RS
            </div>
            {show && (
              <div className="overflow-hidden">
                <p className="text-[13px] font-medium text-white truncate">Rahul Singh</p>
                <p className="text-[11px] text-white/40">Product Manager</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
