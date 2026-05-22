import { useState, useEffect } from 'react'

/**
 * useDebounce — delays updating a value until `delay` ms have passed
 * since the last change.  Great for live search inputs.
 */
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
