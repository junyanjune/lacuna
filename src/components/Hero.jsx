import React, { useRef, useEffect } from 'react'
import FmtPill from './FmtPill.jsx'
import { fmtNum, initials, drawPaperCanvas } from '../utils.js'
import { AV_COLORS } from '../data/papers.js'

function HeroSubCard({ paper, onClick }) {
  const canvasRef = useRef(null)
  useEffect(() => { if (canvasRef.current) drawPaperCanvas(canvasRef.current, paper) }, [paper])

  return (
    <div
      onClick={() => onClick(paper)}
      style={{
        borderRadius: 'var(--r)', overflow: 'hidden', background: 'var(--surface)',
        border: '1px solid var(--border)', cursor: 'pointer',
        display: 'flex', transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.06)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
    >
      <div style={{ width: 110, flexShrink: 0, overflow: 'hidden' }}>
        <canvas ref={canvasRef} width={200} height={400} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} />
      </div>
      <div style={{ padding: '12px 14px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'inline-flex', fontSize: 10, fontWeight: 500, padding: '3px 8px', borderRadius: 10, marginBottom: 5, background: paper.tbg, color: paper.tc }}>
            {paper.topicLabel}
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 12, fontWeight: 700, lineHeight: 1.4, marginBottom: 4, color: 'var(--ink)' }}>
            {paper.title}
          </div>
          <div style={{ fontSize: 10, color: 'var(--ink3)', lineHeight: 1.5 }}>{paper.desc}</div>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
          {paper.fmts.slice(0, 3).map(f => <FmtPill key={f} type={f} />)}
          {paper.fmts.length > 3 && <span style={{ fontSize: 9, color: 'var(--ink4)', alignSelf: 'center' }}>+{paper.fmts.length - 3}</span>}
        </div>
      </div>
    </div>
  )
}

export default function Hero({ papers, onOpen }) {
  const mainRef = useRef(null)
  const main = papers[0]
  const subs = papers.slice(1, 3)

  useEffect(() => { if (mainRef.current && main) drawPaperCanvas(mainRef.current, main) }, [main])

  if (!main) return null

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>

        {/* Main hero */}
        <div
          onClick={() => onOpen(main)}
          style={{
            gridColumn: 1, gridRow: '1/3', borderRadius: 'var(--r)', overflow: 'hidden',
            background: 'var(--surface)', border: '1px solid var(--border)',
            cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
        >
          <canvas ref={mainRef} width={300} height={560} style={{ width: '100%', height: 280, display: 'block' }} />
          <div style={{ padding: '18px 20px 20px' }}>
            <div style={{ display: 'inline-flex', fontSize: 10, fontWeight: 500, padding: '3px 8px', borderRadius: 10, marginBottom: 6, background: main.tbg, color: main.tc }}>
              {main.topicLabel}
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 700, lineHeight: 1.35, marginBottom: 7, color: 'var(--ink)' }}>
              {main.title}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink3)', lineHeight: 1.6, marginBottom: 10 }}>{main.desc}</div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
              {main.fmts.map(f => <FmtPill key={f} type={f} />)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: AV_COLORS[main.id % AV_COLORS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 600, color: '#fff' }}>
                  {initials(main.authors[0])}
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--ink2)', fontWeight: 500 }}>{main.authors[0]}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink4)' }}>{main.roles[0]}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 11, color: 'var(--ink4)' }}>♡ {fmtNum(main.likes)}</span>
                <span style={{ fontSize: 11, color: 'var(--ink4)' }}>✦ {fmtNum(main.comments)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {subs.map(p => <HeroSubCard key={p.id} paper={p} onClick={onOpen} />)}
        </div>
      </div>
    </div>
  )
}
