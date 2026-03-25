import React from 'react'
import { fmtNum } from '../utils.js'

/* ── Shared Avatar ── */
function XAvatar({ av, avc }) {
  return (
    <div style={{
      width: 32, height: 32, borderRadius: '50%', background: avc,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 11, fontWeight: 600, color: '#fff', flexShrink: 0,
    }}>{av}</div>
  )
}

function XHeader({ e, typeLabel, typeBg, typeColor }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
      <XAvatar av={e.av} avc={e.avc} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{e.user}</div>
        <div style={{ fontSize: 10, color: 'var(--ink4)', marginTop: 1 }}>{e.role}</div>
      </div>
      <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 9, fontWeight: 600, padding: '2px 8px', borderRadius: 8, textTransform: 'uppercase', letterSpacing: '0.04em', background: typeBg, color: typeColor }}>
        {typeLabel}
      </span>
    </div>
  )
}

function XFooter({ likes, comments }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--ink4)' }}>♡ {fmtNum(likes)}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--ink4)' }}>✦ {comments}</span>
      <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, padding: '5px 12px', borderRadius: 20, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 11, fontWeight: 500, color: 'var(--ink3)' }}>
        ♡ Like
      </button>
    </div>
  )
}

function AddCTA({ label }) {
  return (
    <div style={{ border: '1.5px dashed var(--border)', borderRadius: 'var(--r)', padding: 14, textAlign: 'center', marginTop: 4, cursor: 'pointer', background: 'rgba(0,0,0,0.01)' }}>
      <div style={{ fontSize: 12, color: 'var(--ink3)' }}>{label}</div>
    </div>
  )
}

/* ── TEXT TAB ── */
export function TextTab({ expls = [] }) {
  return (
    <div>
      <SectionHeader icon="📝" label="Text Explanations" sub="Written breakdowns by researchers & educators" count={expls.length} />
      {expls.map((e, i) => (
        <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '14px', marginBottom: 10 }}>
          <XHeader e={e} typeLabel="Text" typeBg="var(--sage-s)" typeColor="var(--sage)" />
          <div style={{ fontSize: 13, lineHeight: 1.8, color: 'var(--ink2)', marginBottom: 8 }}>{e.body}</div>
          <XFooter likes={e.likes} comments={e.comments} />
        </div>
      ))}
      <AddCTA label="+ Write your own text explanation" />
    </div>
  )
}

/* ── AUDIO TAB ── */
export function AudioTab({ expls = [] }) {
  return (
    <div>
      <SectionHeader icon="🎧" label="Audio Explanations" sub="Podcasts, walkthroughs & recorded breakdowns" count={expls.length} />
      {expls.map((e, i) => (
        <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 10 }}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10, borderBottom: '1px solid var(--border)' }}>
            <XAvatar av={e.av} avc={e.avc} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{e.user}</div>
              <div style={{ fontSize: 10, color: 'var(--ink4)' }}>{e.role}</div>
            </div>
            <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 8px', borderRadius: 8, textTransform: 'uppercase', background: 'var(--amber-s)', color: 'var(--amber)' }}>Audio</span>
          </div>
          <div style={{ padding: 14, background: 'var(--surface2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button style={{ width: 38, height: 38, borderRadius: '50%', background: e.color, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: '#fff', fontSize: 14, marginLeft: 2 }}>▶</span>
              </button>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink2)', marginBottom: 6 }}>{e.title}</div>
                <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, position: 'relative' }}>
                  <div style={{ height: '100%', width: `${e.progress}%`, background: e.color, borderRadius: 2 }} />
                  <div style={{ position: 'absolute', top: '50%', left: `${e.progress}%`, width: 10, height: 10, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.3)', transform: 'translate(-50%,-50%)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5, fontSize: 9, color: 'var(--ink4)', fontFamily: 'var(--font-mono)' }}>
                  <span>2:01</span><span>{e.dur}</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ padding: '8px 14px 4px' }}>
            {e.chapters.map((ch, ci) => (
              <div key={ci} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0', cursor: 'pointer' }}>
                <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--ink4)', minWidth: 28 }}>{ch.split('—')[0].trim()}</span>
                <span style={{ fontSize: 11, color: 'var(--ink3)' }}>{ch.split('—')[1]?.trim()}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '4px 14px 8px', fontSize: 11, color: 'var(--ink3)' }}>{e.desc}</div>
          <div style={{ padding: '0 14px 12px', display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>♡ {fmtNum(e.likes)}</span>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>✦ {e.comments}</span>
          </div>
        </div>
      ))}
      <AddCTA label="🎙️ Upload your audio explanation" />
    </div>
  )
}

/* ── VIDEO TAB ── */
export function VideoTab({ expls = [] }) {
  return (
    <div>
      <SectionHeader icon="🎬" label="Video Explanations" sub="Visual walkthroughs, lab footage & animations" count={expls.length} />
      {expls.map((e, i) => (
        <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 10 }}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10, borderBottom: '1px solid var(--border)' }}>
            <XAvatar av={e.av} avc={e.avc} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{e.user}</div>
              <div style={{ fontSize: 10, color: 'var(--ink4)' }}>{e.role}</div>
            </div>
            <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 8px', borderRadius: 8, textTransform: 'uppercase', background: 'var(--terra-s)', color: 'var(--terra)' }}>Video</span>
          </div>
          <div style={{ position: 'relative', aspectRatio: '16/9', cursor: 'pointer', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: e.bg }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.28)' }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.2)' }}>
                <span style={{ fontSize: 16, color: 'var(--ink)', marginLeft: 3 }}>▶</span>
              </div>
            </div>
            <div style={{ position: 'absolute', bottom: 10, left: 12, right: 60, fontSize: 11, color: '#fff', fontWeight: 500, textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{e.title}</div>
            <div style={{ position: 'absolute', bottom: 10, right: 10, fontSize: 9, color: '#fff', background: 'rgba(0,0,0,0.55)', padding: '2px 6px', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>{e.dur}</div>
          </div>
          <div style={{ padding: '6px 14px', display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {e.chapters.map((ch, ci) => (
              <div key={ci} style={{ flexShrink: 0, fontSize: 10, padding: '4px 10px', borderRadius: 10, background: 'var(--surface2)', color: 'var(--ink3)', cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>
                {ci + 1}. {ch}
              </div>
            ))}
          </div>
          <div style={{ padding: '4px 14px 8px', fontSize: 12, color: 'var(--ink3)' }}>{e.desc}</div>
          <div style={{ padding: '0 14px 12px', display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>♡ {fmtNum(e.likes)}</span>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>✦ {e.comments}</span>
          </div>
        </div>
      ))}
      <AddCTA label="🎬 Upload your video explanation" />
    </div>
  )
}

/* ── COMIC TAB ── */
function ComicPanel({ panel }) {
  return (
    <div style={{ flexShrink: 0, width: 160, background: '#fff', border: '2px solid var(--ink)', borderRadius: 6, overflow: 'hidden', fontFamily: 'var(--font-hand)' }}>
      <div style={{ width: '100%', height: 120, background: panel.bg, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 20, top: 20, width: 55, height: 68, background: 'rgba(0,0,0,0.12)', borderRadius: 8, border: '2px solid rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: 24 }}>{panel.emoji}</div>
        </div>
        {panel.bubbleText && (
          <div style={{
            position: 'absolute', top: 6, [panel.bubbleRight ? 'right' : 'left']: 6,
            background: '#fff', border: '2px solid var(--ink)', borderRadius: 10,
            padding: '3px 7px', fontSize: 9, fontFamily: 'var(--font-hand)', color: 'var(--ink)',
            lineHeight: 1.25, maxWidth: 100,
          }}>
            {panel.bubbleText}
          </div>
        )}
        {panel.thinkText && (
          <div style={{
            position: 'absolute', bottom: 6, left: 6, right: 6,
            background: '#fff', border: '2px dashed var(--ink)', borderRadius: 10,
            padding: '3px 7px', fontSize: 9, fontFamily: 'var(--font-hand)', color: 'var(--ink)',
            lineHeight: 1.2,
          }}>
            {panel.thinkText}
          </div>
        )}
      </div>
      <div style={{ padding: '6px 8px', fontSize: 12, color: 'var(--ink)', lineHeight: 1.35, borderTop: '2px solid var(--ink)', fontFamily: 'var(--font-hand)' }}>
        {panel.caption}
      </div>
    </div>
  )
}

export function ComicTab({ expls = [] }) {
  return (
    <div>
      <SectionHeader icon="🎨" label="Comic Explanations" sub="Science concepts through illustrated strips" count={expls.length} />
      {expls.map((e, i) => (
        <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 10 }}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10, borderBottom: '1px solid var(--border)' }}>
            <XAvatar av={e.av} avc={e.avc} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{e.user}</div>
              <div style={{ fontSize: 10, color: 'var(--ink4)' }}>{e.role}</div>
            </div>
            <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 8px', borderRadius: 8, textTransform: 'uppercase', background: 'var(--purple-s)', color: 'var(--purple)' }}>Comic</span>
          </div>
          <div style={{ padding: 14, background: 'var(--surface2)' }}>
            <div style={{ fontFamily: 'var(--font-hand)', fontSize: 14, color: 'var(--ink2)', marginBottom: 10, fontWeight: 700 }}>"{e.title}"</div>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 4 }}>
              {e.panels.map((panel, pi) => <ComicPanel key={pi} panel={panel} />)}
            </div>
          </div>
          <div style={{ padding: '10px 14px', fontSize: 11, color: 'var(--ink3)', lineHeight: 1.6 }}>{e.footer}</div>
          <div style={{ padding: '0 14px 12px', display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>♡ {fmtNum(e.likes)}</span>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>✦ {e.comments}</span>
          </div>
        </div>
      ))}
      <AddCTA label="🎨 Submit your comic strip" />
    </div>
  )
}

/* ── COMEDY TAB ── */
export function ComedyTab({ expls = [] }) {
  return (
    <div>
      <SectionHeader icon="🎤" label="Stand-up Comedy" sub="Science through comedy — because laughter opens minds" count={expls.length} />
      {expls.map((e, i) => (
        <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 10 }}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10, borderBottom: '1px solid var(--border)' }}>
            <XAvatar av={e.av} avc={e.avc} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{e.user}</div>
              <div style={{ fontSize: 10, color: 'var(--ink4)' }}>{e.role}</div>
            </div>
            <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 8px', borderRadius: 8, textTransform: 'uppercase', background: 'var(--pink-s)', color: 'var(--pink)' }}>Stand-up</span>
          </div>
          <div style={{ padding: '16px 14px', background: 'linear-gradient(180deg,#1a0e2e 0%,#0d0820 100%)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', width: 180, height: 200, background: 'radial-gradient(ellipse at top,rgba(255,240,180,0.18) 0%,transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ textAlign: 'center', marginBottom: 12, fontSize: 28 }}>🎤</div>
            <div style={{ fontFamily: 'var(--font-hand)', fontSize: 14, color: 'rgba(255,240,180,0.7)', textAlign: 'center', marginBottom: 14 }}>"{e.title}"</div>
            {e.jokes.map((j, ji) => (
              <div key={ji} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '12px 14px', marginBottom: 8 }}>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 6 }}>{j.setup}</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#ffd86e', lineHeight: 1.6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.08)' }}>↳ {j.punchline}</div>
              </div>
            ))}
            <div style={{ textAlign: 'center', fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', fontFamily: 'var(--font-mono)', marginTop: 10 }}>— · · · *APPLAUSE* · · · —</div>
          </div>
          <div style={{ padding: '10px 14px', fontSize: 11, color: 'var(--ink3)', background: 'var(--surface)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 500, color: 'var(--pink)' }}>🎤 {e.user}</span> · {e.role}
          </div>
          <div style={{ padding: '0 14px 12px', display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>♡ {fmtNum(e.likes)}</span>
            <span style={{ fontSize: 11, color: 'var(--ink4)' }}>✦ {e.comments}</span>
          </div>
        </div>
      ))}
      <AddCTA label="🎤 Submit your stand-up bit about this paper" />
    </div>
  )
}

/* ── Shared Section Header ── */
function SectionHeader({ icon, label, sub, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
      <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{label}</div>
        <div style={{ fontSize: 11, color: 'var(--ink4)', marginTop: 1 }}>{sub}</div>
      </div>
      <span style={{ fontSize: 10, color: 'var(--ink4)', background: 'var(--surface2)', padding: '2px 8px', borderRadius: 10 }}>{count}</span>
    </div>
  )
}
