import React from 'react'

export const CL_ICON = { tech: '💻', health: '🩺', biz: '📊', design: '🎨', media: '🎬', law: '⚖️', gov: '🏛️', edu: '🎓', eng: '⚙️', sci: '🔬', agri: '🌱', entre: '🚀' }
export const CL_GRAD = {
  tech: ['#4F46E5', '#06B6D4'], health: ['#059669', '#34D399'], biz: ['#D97706', '#FBBF24'], design: ['#DB2777', '#F472B6'], media: ['#7C3AED', '#C084FC'], law: ['#1E3A8A', '#60A5FA'],
  gov: ['#0F766E', '#5EEAD4'], edu: ['#EA580C', '#FDBA74'], eng: ['#475569', '#94A3B8'], sci: ['#2563EB', '#67E8F9'], agri: ['#15803D', '#86EFAC'], entre: ['#DC2626', '#FCA5A5'],
}

const P = {
  cap: 'M22 10 12 5 2 10l10 5 10-5Z M6 12v5c3 3 9 3 12 0v-5',
  laptop: 'M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16',
  heart: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  bank: 'M3 22h18 M6 18v-7 M10 18v-7 M14 18v-7 M18 18v-7 M12 2 20 7H4Z',
  flask: 'M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2 M8.5 2h7',
  wrench: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  pencil: 'M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z',
  chart: 'M12 20V10 M18 20V4 M6 20v-4',
  brief: 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16 M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
  sprout: 'M7 20h10 M10 20c5.5-2.5.8-6.4 3-10 M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z',
}
const CX = 150, CY = 320

const ring = (names, R, dur, rev) => (
  <g>
    <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`${rev ? -360 : 360} ${CX} ${CY}`} dur={dur + 's'} repeatCount="indefinite" />
    {names.map((n, i) => {
      const a = (Math.PI * 2 * i) / names.length, x = CX + R * Math.cos(a), y = CY + R * Math.sin(a)
      return (
        <g key={n}>
          <animateTransform attributeName="transform" type="rotate" from={`0 ${x} ${y}`} to={`${rev ? 360 : -360} ${x} ${y}`} dur={dur + 's'} repeatCount="indefinite" />
          <circle cx={x} cy={y} r="23" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.55)" />
          <g transform={`translate(${x - 12} ${y - 12})`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={P[n]} /></g>
        </g>)
    })}
  </g>
)

/** Left: career icons orbiting a glowing centre. Animation only, no text. */
export function OrbitPanel() {
  return (
    <div className="sa" aria-hidden="true">
      <svg viewBox="0 0 300 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ob" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#010208" /><stop offset=".5" stopColor="#060B18" /><stop offset="1" stopColor="#1A2236" /></linearGradient>
          <radialGradient id="og"><stop offset="0" stopColor="#E2E8F0" stopOpacity=".55" /><stop offset="1" stopColor="#94A3B8" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="300" height="640" fill="url(#ob)" />
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 97) % 300} cy={(i * 53) % 640} r={i % 3 ? 1.2 : 2} fill="#fff" className="twk" style={{ animationDelay: (i % 7) * 0.4 + 's' }} />)}
        <circle cx={CX} cy={CY} r="120" fill="url(#og)" className="glow" />
        {[60, 96].map((r) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="rgba(255,255,255,.25)" strokeDasharray="3 7" />)}
        <circle cx={CX} cy={CY} r="42" fill="rgba(255,255,255,.18)" className="pulse" />
        <circle cx={CX} cy={CY} r="30" fill="#fff" />
        <g transform={`translate(${CX - 15} ${CY - 15}) scale(1.25)`} fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={P.cap} /></g>
        {ring(["laptop", "heart", "bank"], 60, 22)}
        {ring(['flask', 'wrench', 'pencil', 'chart', 'brief', 'sprout'], 112, 36, true)}
      </svg>
    </div>
  )
}

/** Right: the Jarvis rocket (animated GIF) that climbs slowly as the student answers. Animation only, no text. */
export function RocketPanel({ pct = 0 }) {
  const top = 60 - Math.min(1, Math.max(0, pct / 100)) * 40
  const tints = ['#FFFFFF', '#FFFFFF', '#DBEAFE', '#FFFFFF', '#FEF3C7']
  const stars = Array.from({ length: 70 }, (_, i) => [(i * 71 + (i % 5) * 13) % 300, (i * 47 + (i % 7) * 29) % 640, i % 9 === 0 ? 1.9 : i % 3 ? 0.8 : 1.2, tints[i % 5], 0.45 + ((i * 17) % 50) / 100])
  const streaks = Array.from({ length: 6 }, (_, i) => ({ x: 20 + ((i * 97) % 262), len: 30 + ((i * 29) % 40), t: 4 + (i % 4) * 1.1, d: -((i * 1.1) % 5) }))
  return (
    <div className="sa sa-rocket" aria-hidden="true">
      <svg viewBox="0 0 300 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#010208" /><stop offset=".45" stopColor="#050913" /><stop offset=".8" stopColor="#0B1222" /><stop offset="1" stopColor="#1A2236" /></linearGradient>
          <linearGradient id="mw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#CBD5E1" stopOpacity=".16" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <filter id="mwb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <rect x="-60" width="420" height="640" fill="url(#rb)" />
        <ellipse cx="150" cy="250" rx="60" ry="330" fill="url(#mw)" filter="url(#mwb)" transform="rotate(32 150 250)" />
        <g>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="0 640" dur="14s" repeatCount="indefinite" />
          {[0, -640].map((o) => <g key={o} transform={`translate(0 ${o})`}>{stars.map(([x, yy, r, f, op], i) => <circle key={i} cx={x} cy={yy} r={r} fill={f} opacity={op} className={i % 4 === 0 ? 'twk' : undefined} style={i % 4 === 0 ? { animationDelay: (i % 9) * 0.5 + 's' } : undefined} />)}</g>)}
        </g>
        {streaks.map((k, i) => <line key={i} x1={k.x} y1="0" x2={k.x} y2={k.len} stroke="#E2E8F0" strokeWidth="1.2" strokeLinecap="round" className="streak" style={{ '--t': k.t + 's', animationDelay: k.d + 's' }} />)}
      </svg>
      <div className="rk-wrap" style={{ top: top + '%' }}><img src="/rocket.gif" alt="" className="rk-img" /></div>
    </div>
  )
}

/** Soft animated shapes behind page headings. */
export function Blobs() {
  return <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
}
