import React from 'react'
import { TOPICS } from '../data/papers.js'

export default function TopicBar({ active, onSelect }) {
  return (
    <div style={{
      background: 'var(--bg)', borderBottom: '1px solid var(--border)',
      padding: '0 20px', position: 'sticky', top: 56, zIndex: 90,
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 6,
        padding: '10px 0', overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {TOPICS.map(t => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            style={{
              flexShrink: 0, padding: '6px 14px', borderRadius: 20,
              fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
              border: active === t.id ? 'none' : '1px solid transparent',
              background: active === t.id ? 'var(--ink)' : 'var(--surface)',
              color: active === t.id ? '#fff' : 'var(--ink3)',
              transition: 'all 0.15s',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}
