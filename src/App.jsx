import React, { useState, useMemo } from 'react'
import Nav from './components/Nav.jsx'
import TopicBar from './components/TopicBar.jsx'
import Hero from './components/Hero.jsx'
import PaperCard from './components/PaperCard.jsx'
import DetailSheet from './components/DetailSheet.jsx'
import { useSheet } from './hooks/useSheet.js'
import { PAPERS } from './data/papers.js'

export default function App() {
  const [activeTopic, setActiveTopic] = useState('all')
  const [searchQ, setSearchQ] = useState('')
  const { paper, open, openSheet, closeSheet } = useSheet()

  const filtered = useMemo(() => {
    const q = searchQ.toLowerCase()
    return PAPERS.filter(p => {
      const topicOk = activeTopic === 'all' || p.topic === activeTopic
      const searchOk = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
      return topicOk && searchOk
    })
  }, [activeTopic, searchQ])

  return (
    <>
      <Nav searchQ={searchQ} onSearch={setSearchQ} />
      <TopicBar active={activeTopic} onSelect={setActiveTopic} />

      {/* Hero */}
      {filtered.length > 0 && (
        <Hero papers={filtered} onOpen={openSheet} />
      )}

      {/* Feed */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700, color: 'var(--ink)' }}>
            Latest Dispatches
          </h2>
          <span style={{ fontSize: 12, color: 'var(--ink3)', cursor: 'pointer' }}>See all →</span>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--ink4)' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 14 }}>No papers found for "{searchQ}"</div>
          </div>
        ) : (
          <div style={{
            columns: '2 260px',
            columnGap: 12,
          }}>
            {filtered.map((p, i) => (
              <PaperCard
                key={p.id}
                paper={p}
                onClick={openSheet}
                style={{ animationDelay: `${i * 0.05}s` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--ink4)', fontSize: 11, borderTop: '1px solid var(--border)', marginTop: 40 }}>
        <strong style={{ color: 'var(--red)', fontFamily: 'var(--font-serif)', fontSize: 14 }}>Lacuna</strong>
        &nbsp;·&nbsp;
        <em>lacuna</em> (Latin) — a gap, a missing piece, the space before understanding
        &nbsp;·&nbsp;
        Text · Audio · Video · Comics · Stand-up
      </footer>

      {/* Detail Sheet */}
      <DetailSheet paper={paper} open={open} onClose={closeSheet} />
    </>
  )
}
