import { useState, useEffect } from 'react'

/**
 * useWindowSize — returns current { width, height } on every resize.
 * Useful for adapting layouts (e.g., auto-collapse sidebar on mobile).
 */
export default function useWindowSize() {
  const [size, setSize] = useState({
    width:  typeof window !== 'undefined' ? window.innerWidth  : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handler = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}
