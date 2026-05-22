/**
 * Get initials from a full name (max 2 chars)
 */
export const getInitials = name =>
  name
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/**
 * Clamp a number between min and max
 */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)

/**
 * Filter table rows by search query and status/role filter
 */
export const filterRows = (rows, search, filter) => {
  const q = search.toLowerCase().trim()
  return rows.filter(r => {
    const matchSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.role.toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q)
    const matchFilter =
      filter === 'All' ||
      r.status === filter ||
      r.role === filter
    return matchSearch && matchFilter
  })
}

/**
 * Paginate an array
 */
export const paginate = (arr, page, perPage) =>
  arr.slice((page - 1) * perPage, page * perPage)
