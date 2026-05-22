import React, { useState, useEffect } from 'react'

const DEFAULT_FORM = { name: '', email: '', role: 'Editor', status: 'Active' }

export default function AddMemberModal({ onClose, onSave }) {
  const [form, setForm] = useState(DEFAULT_FORM)
  const [errors, setErrors] = useState({})

  // Close on Escape key
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const set = key => e => {
    setForm(f => ({ ...f, [key]: e.target.value }))
    setErrors(er => ({ ...er, [key]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim())            errs.name  = 'Name is required'
    if (!form.email.trim())           errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (validate()) onSave(form)
  }

  return (
    /* Overlay */
    <div
      className="fixed inset-0 bg-navy/50 flex items-center justify-center z-50 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Modal box */}
      <div
        className="bg-white rounded-2xl p-7 w-[440px] max-w-[92vw] shadow-modal animate-scaleIn"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 id="modal-title" className="font-heading font-bold text-[18px] text-navy mb-1">
              Add Team Member
            </h2>
            <p className="text-[13px] text-gray-400">Fill in the details below to invite someone.</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-sand flex items-center justify-center text-gray-400 hover:text-navy hover:bg-sand-200 transition-all duration-150"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Name */}
          <div>
            <label className="form-label" htmlFor="modal-name">Full Name</label>
            <input
              id="modal-name"
              className={`form-input ${errors.name ? 'border-red-400 focus:border-red-400' : ''}`}
              value={form.name}
              onChange={set('name')}
              placeholder="e.g. Priya Sharma"
            />
            {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="form-label" htmlFor="modal-email">Email</label>
            <input
              id="modal-email"
              type="email"
              className={`form-input ${errors.email ? 'border-red-400 focus:border-red-400' : ''}`}
              value={form.email}
              onChange={set('email')}
              placeholder="name@company.com"
            />
            {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Role */}
          <div>
            <label className="form-label" htmlFor="modal-role">Role</label>
            <select id="modal-role" className="form-input" value={form.role} onChange={set('role')}>
              <option>Admin</option>
              <option>Editor</option>
              <option>Viewer</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="form-label" htmlFor="modal-status">Status</label>
            <select id="modal-status" className="form-input" value={form.status} onChange={set('status')}>
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2.5 justify-end mt-2">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Add Member</button>
        </div>
      </div>
    </div>
  )
}
