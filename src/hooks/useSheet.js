import { useState, useEffect, useCallback } from 'react'

export function useSheet() {
  const [paper, setPaper] = useState(null)
  const [open, setOpen] = useState(false)

  const openSheet = useCallback((p) => {
    setPaper(p)
    setOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeSheet = useCallback(() => {
    setOpen(false)
    document.body.style.overflow = ''
    setTimeout(() => setPaper(null), 400)
  }, [])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeSheet() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [closeSheet])

  return { paper, open, openSheet, closeSheet }
}
