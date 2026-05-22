import React from 'react'

/**
 * Button — reusable button primitive.
 *
 * @param {'primary'|'outline'|'danger'} variant
 * @param {'sm'|'md'}                   size
 */
export default function Button({
  variant  = 'primary',
  size     = 'md',
  onClick,
  disabled = false,
  children,
  className = '',
  ...rest
}) {
  const base    = 'btn'
  const varMap  = { primary: 'btn-primary', outline: 'btn-outline', danger: 'btn-danger' }
  const sizeMap = { sm: 'btn-sm', md: '' }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${varMap[variant] ?? ''} ${sizeMap[size] ?? ''} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      {...rest}
    >
      {children}
    </button>
  )
}
