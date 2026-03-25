import React, { useRef, useEffect } from 'react'
import FmtPill from './FmtPill.jsx'
import { fmtNum, initials, drawPaperCanvas } from '../utils.js'
import { AV_COLORS as AVC } from '../data/papers.js'

export default function PaperCard({ paper, onClick, style = {} }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (canvasRef.current) drawPaperCanvas(canvasRef.current, paper)
  }, [paper])

  const avColor = AVC[paper.id % AVC.length]

  return (
    <div
      onClick={() => onClick(paper)}
      className="fade-up"
      style={{
        borderRadius: 'var(--r)', overflow: 'hidden',
        background: 'var(--surface)', border: '1px solid var(--border)',
        cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
        breakInside: 'avoid', marginBottom: 12,
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.07)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
    >
      {/* Visual */}
      <div style={{ width: '100%', height: paper.imgH, overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          width={300}
          height={paper.imgH * 2}
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
      </div>

      {/* Body */}
      <div style={{ padding: '10px 12px 12px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', fontSize: 10, fontWeight: 500,
          padding: '3px 8px', borderRadius: 10, marginBottom: 6,
          background: paper.tbg, color: paper.tc,
        }}>
          {paper.topicLabel}
        </div>

        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 13, fontWeight: 700, lineHeight: 1.4, color: 'var(--ink)', marginBottom: 4 }}>
          {paper.title}
        </div>
        <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.6, marginBottom: 8 }}>
          {paper.desc}
        </div>

        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
          {paper.fmts.map(f => <FmtPill key={f} type={f} />)}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 20, height: 20, borderRadius: '50%', background: avColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 8, fontWeight: 600, color: '#fff', flexShrink: 0,
            }}>
              {initials(paper.authors[0])}
            </div>
            <div>
              <div style={{ fontSize: 10, color: 'var(--ink2)', fontWeight: 500 }}>
                {paper.authors[0].split(' ').slice(-1)[0]}
              </div>
              <div style={{ fontSize: 9, color: 'var(--ink4)' }}>
                {paper.roles[0].split(',')[0]}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: 'var(--ink4)' }}>
              ♡ {fmtNum(paper.likes)}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: 'var(--ink4)' }}>
              ✦ {fmtNum(paper.comments)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
