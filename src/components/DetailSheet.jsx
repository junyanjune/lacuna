import React, { useState, useEffect } from 'react'
import FmtPill from './FmtPill.jsx'
import { TextTab, AudioTab, VideoTab, ComicTab, ComedyTab } from './ExplTabs.jsx'
import { fmtNum } from '../utils.js'

const TABS = [
  { id: 'paper',  label: '📄 Paper' },
  { id: 'text',   label: '📝 Text',     key: 'textExpls' },
  { id: 'audio',  label: '🎧 Audio',    key: 'audioExpls' },
  { id: 'video',  label: '🎬 Video',    key: 'videoExpls' },
  { id: 'comic',  label: '🎨 Comics',   key: 'comicExpls' },
  { id: 'comedy', label: '🎤 Stand-up', key: 'comedyExpls' },
]

function PaperTab({ paper }) {
  return (
    <div style={{ paddingTop: 18 }}>
      <div style={{ fontSize: 13, lineHeight: 1.85, color: 'var(--ink2)', marginBottom: 14 }}>{paper.abstract}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        {[
          ['Journal', paper.journal],
          ['Authors', `${paper.authors.length} researchers`],
          ['Views', fmtNum(paper.views)],
          ['Formats', `${paper.fmts.length} formats`],
        ].map(([lbl, val]) => (
          <div key={lbl} style={{ background: 'var(--surface2)', borderRadius: 'var(--rsm)', padding: '10px 12px' }}>
            <div style={{ fontSize: 9, fontWeight: 500, color: 'var(--ink4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{lbl}</div>
            <div style={{ fontSize: 12, color: 'var(--ink2)', fontFamily: 'var(--font-mono)' }}>{val}</div>
          </div>
        ))}
      </div>
      <div style={{ background: 'var(--surface2)', borderRadius: 'var(--rsm)', padding: '9px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink3)', marginBottom: 12, wordBreak: 'break-all' }}>
        DOI: {paper.doi}
      </div>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 16 }}>
        {paper.tags.map(t => (
          <span key={t} style={{ fontSize: 10, color: 'var(--ink3)', background: 'var(--surface2)', padding: '3px 8px', borderRadius: 8 }}>{t}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={() => window.open(paper.url, '_blank')}
          style={{ flex: 1, padding: '11px 0', borderRadius: 10, fontSize: 13, fontWeight: 500, border: 'none', background: 'var(--red)', color: '#fff', cursor: 'pointer' }}
        >
          Read Full Paper ↗
        </button>
        <button
          style={{ flex: 1, padding: '11px 0', borderRadius: 10, fontSize: 13, fontWeight: 500, border: '1px solid var(--border)', background: 'transparent', color: 'var(--ink2)', cursor: 'pointer' }}
        >
          Ask Claude ↗
        </button>
      </div>
    </div>
  )
}

export default function DetailSheet({ paper, open, onClose }) {
  const [activeTab, setActiveTab] = useState('paper')

  useEffect(() => { if (open) setActiveTab('paper') }, [open, paper])

  if (!paper) return null

  const tabCount = (key) => (paper[key] || []).length

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: open ? 'rgba(0,0,0,0.52)' : 'transparent',
          pointerEvents: open ? 'auto' : 'none',
          transition: 'background 0.3s',
        }}
      />

      {/* Sheet */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', zIndex: 210,
        width: '100%', maxWidth: 680, maxHeight: '93vh', overflowY: 'auto',
        background: 'var(--surface)', borderRadius: '20px 20px 0 0',
        boxShadow: '0 -4px 40px rgba(0,0,0,0.18)',
        transform: open ? 'translate(-50%, 0)' : 'translate(-50%, 100%)',
        transition: 'transform 0.4s cubic-bezier(0.22, 0.68, 0, 1.15)',
      }}>
        {/* Handle */}
        <div style={{ width: 36, height: 4, background: 'var(--ink4)', opacity: 0.28, borderRadius: 2, margin: '12px auto 0' }} />

        {/* Close */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 14, right: 14, background: 'var(--surface2)', border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 5, fontSize: 12, color: 'var(--ink3)' }}
        >
          ✕
        </button>

        <div style={{ padding: '16px 20px 40px' }}>
          {/* Badges */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ fontSize: 10, fontWeight: 500, padding: '3px 10px', borderRadius: 10, background: paper.tbg, color: paper.tc }}>{paper.topicLabel}</span>
            {paper.fmts.map(f => <FmtPill key={f} type={f} size="md" />)}
          </div>

          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 700, lineHeight: 1.35, marginBottom: 6, color: 'var(--ink)' }}>
            {paper.title}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink4)', marginBottom: 16, letterSpacing: '0.03em' }}>
            {paper.journal} · {fmtNum(paper.likes)} likes · {fmtNum(paper.comments)} comments
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: 0, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {TABS.map(t => {
              const count = t.key ? tabCount(t.key) : null
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    flexShrink: 0, padding: '10px 14px', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
                    border: 'none', background: 'none', cursor: 'pointer',
                    color: activeTab === t.id ? 'var(--red)' : 'var(--ink3)',
                    borderBottom: activeTab === t.id ? '2px solid var(--red)' : '2px solid transparent',
                    transition: 'all 0.15s',
                  }}
                >
                  {t.label} {count !== null ? `(${count})` : ''}
                </button>
              )
            })}
          </div>

          {/* Tab panes */}
          {activeTab === 'paper'  && <PaperTab paper={paper} />}
          {activeTab === 'text'   && <TextTab   expls={paper.textExpls} />}
          {activeTab === 'audio'  && <AudioTab  expls={paper.audioExpls} />}
          {activeTab === 'video'  && <VideoTab  expls={paper.videoExpls} />}
          {activeTab === 'comic'  && <ComicTab  expls={paper.comicExpls} />}
          {activeTab === 'comedy' && <ComedyTab expls={paper.comedyExpls} />}
        </div>
      </div>
    </>
  )
}
