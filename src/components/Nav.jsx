import React from 'react'

export default function Nav({ searchQ, onSearch }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(247,244,239,0.96)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 20px',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto', height: 56,
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 900, color: 'var(--red)', letterSpacing: '-0.02em', flexShrink: 0 }}>
          Lacuna
          <span style={{ color: 'var(--ink4)', fontWeight: 400, fontSize: 10, fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', marginLeft: 8, fontStyle: 'italic' }}>
            · filling the gap
          </span>
        </div>

        <div style={{
          flex: 1, maxWidth: 320, display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--surface2)', borderRadius: 24, padding: '0 14px', height: 36,
          border: '1px solid var(--border)',
        }}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.35, flexShrink: 0 }}>
            <circle cx="6.5" cy="6.5" r="4.5"/><path d="M10.5 10.5l3 3"/>
          </svg>
          <input
            type="text"
            placeholder="Search papers, topics, authors..."
            value={searchQ}
            onChange={e => onSearch(e.target.value)}
            style={{
              flex: 1, border: 'none', background: 'none', outline: 'none',
              fontSize: 13, color: 'var(--ink2)', fontFamily: 'var(--font-sans)',
            }}
          />
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 4, padding: '6px 14px',
            borderRadius: 20, fontSize: 12, fontWeight: 500, border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--ink2)', whiteSpace: 'nowrap',
          }}>
            + Share Note
          </button>
          <button style={{
            padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500,
            border: 'none', background: 'var(--red)', color: '#fff',
          }}>
            Subscribe
          </button>
        </div>
      </div>
    </nav>
  )
}
