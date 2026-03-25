export function fmtNum(n) {
  if (n >= 10000) return (n / 1000).toFixed(0) + 'k'
  if (n >= 1000)  return (n / 1000).toFixed(1) + 'k'
  return String(n)
}

export function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

export function drawPaperCanvas(canvas, paper) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const w = canvas.width, h = canvas.height
  ctx.fillStyle = paper.ic
  ctx.fillRect(0, 0, w, h)
  ctx.globalAlpha = 0.12
  for (let i = 0; i < 4; i++) {
    ctx.beginPath()
    ctx.arc(
      w * (0.15 + i * 0.22 + Math.random() * 0.08),
      h * (0.25 + Math.random() * 0.5),
      18 + Math.random() * 36,
      0, Math.PI * 2
    )
    ctx.fillStyle = paper.ia
    ctx.fill()
  }
  ctx.globalAlpha = 0.055
  for (let i = 0; i < 55; i++) {
    ctx.beginPath()
    ctx.arc(Math.random() * w, Math.random() * h, 1.4, 0, Math.PI * 2)
    ctx.fillStyle = paper.ia
    ctx.fill()
  }
  const emojis = ['⚛','🧬','🤖','🔭','🧠','🌍','⚡','🦾','🔬','☀']
  ctx.globalAlpha = 0.28
  ctx.font = `${24 + paper.id % 6 * 4}px serif`
  ctx.fillStyle = paper.ia
  ctx.fillText(emojis[paper.id % 10], w * 0.6, h * 0.62)
  ctx.globalAlpha = 0.45
  ctx.font = '500 9px DM Sans, sans-serif'
  ctx.fillStyle = paper.ia
  ctx.fillText(paper.tags[0] || '', 10, h - 10)
  ctx.globalAlpha = 1
}

export const FMT_META = {
  paper:  { label: 'Paper',    bg: 'var(--slate-s)', color: 'var(--slate)' },
  text:   { label: 'Text',     bg: 'var(--sage-s)',  color: 'var(--sage)'  },
  audio:  { label: 'Audio',    bg: 'var(--amber-s)', color: 'var(--amber)' },
  video:  { label: 'Video',    bg: 'var(--terra-s)', color: 'var(--terra)' },
  comic:  { label: 'Comic',    bg: 'var(--purple-s)',color: 'var(--purple)' },
  comedy: { label: 'Stand-up', bg: 'var(--pink-s)',  color: 'var(--pink)'  },
}
