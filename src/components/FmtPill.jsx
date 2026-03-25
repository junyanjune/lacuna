import React from 'react'
import { FMT_META } from '../utils.js'

export default function FmtPill({ type, size = 'sm' }) {
  const meta = FMT_META[type] || {}
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      fontSize: size === 'sm' ? 9 : 11, fontWeight: 600,
      padding: size === 'sm' ? '2px 6px' : '3px 10px',
      borderRadius: 6, letterSpacing: '0.03em', textTransform: 'uppercase',
      background: meta.bg, color: meta.color,
    }}>
      {meta.label}
    </span>
  )
}
