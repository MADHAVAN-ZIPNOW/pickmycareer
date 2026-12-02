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
          <linearGradient id="ob" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1E1B4B" /><stop offset=".6" stopColor="#4338CA" /><stop offset="1" stopColor="#7C3AED" /></linearGradient>
          <radialGradient id="og"><stop offset="0" stopColor="#C4B5FD" stopOpacity=".95" /><stop offset="1" stopColor="#6366F1" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="300" height="640" fill="url(#ob)" />
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 97) % 300} cy={(i * 53) % 640} r={i % 3 ? 1.2 : 2} fill="#fff" className="twk" style={{ animationDelay: (i % 7) * 0.4 + 's' }} />)}
        <circle cx={CX} cy={CY} r="120" fill="url(#og)" className="glow" />
        {[70, 112].map((r) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="rgba(255,255,255,.25)" strokeDasharray="3 7" />)}
        <circle cx={CX} cy={CY} r="42" fill="rgba(255,255,255,.18)" className="pulse" />
        <circle cx={CX} cy={CY} r="30" fill="#fff" />
        <g transform={`translate(${CX - 15} ${CY - 15}) scale(1.25)`} fill="none" stroke="#4338CA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={P.cap} /></g>
        {ring(["laptop", "heart", "bank"], 70, 22)}
        {ring(['flask', 'wrench', 'pencil', 'chart', 'brief', 'sprout'], 112, 36, true)}
      </svg>
    </div>
  )
}

/** Right: a fast rocket that climbs as the student answers. Animation only, no text. */
export function RocketPanel({ pct = 0 }) {
  const y = 520 - Math.min(1, Math.max(0, pct / 100)) * 330
  const stars = Array.from({ length: 24 }, (_, i) => [(i * 71) % 300, (i * 47) % 640, i % 3 ? 1.1 : 1.9])
  const streaks = Array.from({ length: 16 }, (_, i) => ({ x: 14 + ((i * 53) % 272), len: 40 + ((i * 29) % 70), t: 0.7 + (i % 5) * 0.22, d: -((i * 0.37) % 2) }))
  return (
    <div className="sa" aria-hidden="true">
      <svg viewBox="0 0 300 640" preserveAspectRatio="xMidYMid slice" shapeRendering="geometricPrecision">
        <defs>
          <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4C1D95" /><stop offset=".5" stopColor="#7C3AED" /><stop offset="1" stopColor="#EC4899" /></linearGradient>
          <linearGradient id="rbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#06080F" /><stop offset=".4" stopColor="#3B4658" /><stop offset=".62" stopColor="#1B2230" /><stop offset="1" stopColor="#06080F" /></linearGradient>
          <linearGradient id="rfin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0B0F1A" /><stop offset="1" stopColor="#2A3345" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".25" stopColor="#BAE6FD" /><stop offset=".6" stopColor="#60A5FA" /><stop offset="1" stopColor="#8B5CF6" stopOpacity="0" /></linearGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#FDE68A" stopOpacity=".55" /><stop offset="1" stopColor="#F472B6" stopOpacity="0" /></radialGradient>
          <filter id="rblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
        </defs>
        <rect x="-60" width="420" height="640" fill="url(#rb)" />
        <g>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="0 640" dur="3.2s" repeatCount="indefinite" />
          {[0, -640].map((o) => <g key={o} transform={`translate(0 ${o})`}>{stars.map(([x, yy, r], i) => <circle key={i} cx={x} cy={yy} r={r} fill="#fff" opacity=".9" />)}</g>)}
        </g>
        {streaks.map((k, i) => <line key={i} x1={k.x} y1="0" x2={k.x} y2={k.len} stroke="#fff" strokeWidth="1.6" strokeLinecap="round" className="streak" style={{ '--t': k.t + 's', animationDelay: k.d + 's' }} />)}
        <g className="rocket" style={{ transform: `translate(150px, ${y}px)` }}>
          <circle r="120" cy="10" fill="url(#rg)" className="glow2" />
          <g className="shake">
            <g transform="scale(1.7)">
              <g className="flame">
                <path d="M-14 30 Q0 118 14 30Z" fill="#8B5CF6" opacity=".55" filter="url(#rblur)" />
                <path d="M-10 30 Q0 100 10 30Z" fill="url(#fl)" />
                <path d="M-5.5 30 Q0 72 5.5 30Z" fill="#fff" />
              </g>
              {[[-7, 70], [6, 84], [-3, 98], [9, 64]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={2.2 - i * 0.25} fill="#E0F2FE" className="spark" style={{ animationDelay: i * 0.12 + 's' }} />)}
              <path d="M-14 12 L-30 40 L-14 31Z" fill="url(#rfin)" /><path d="M14 12 L30 40 L14 31Z" fill="url(#rfin)" />
              <path d="M-14 31 L-30 40 L-27.5 37 L-14 28Z M14 31 L30 40 L27.5 37 L14 28Z" fill="#F97316" opacity=".95" />
              <rect x="-21" y="-8" width="8" height="15" rx="2.2" fill="#111827" /><rect x="13" y="-8" width="8" height="15" rx="2.2" fill="#111827" />
              <rect x="-21" y="-8" width="8" height="2.6" rx="1.3" fill="#374151" /><rect x="13" y="-8" width="8" height="2.6" rx="1.3" fill="#374151" />
              <rect x="-9.5" y="27" width="19" height="7" rx="2" fill="#05070C" /><rect x="-9.5" y="27" width="19" height="1.6" fill="#475569" />
              <path d="M0 -56 C13 -42 16 -16 14.5 28 L-14.5 28 C-16 -16 -13 -42 0 -56Z" fill="url(#rbody)" />
              <path d="M0 -56 C13 -42 16 -16 14.5 28" fill="none" stroke="#7DD3FC" strokeOpacity=".55" strokeWidth="1.1" />
              <path d="M-14.8 -16 L14.8 -16 L15 -8 L-15 -8Z" fill="#F97316" /><path d="M-15 -8 L15 -8 L15.1 -5.6 L-15.1 -5.6Z" fill="#DC2626" /><path d="M-14.7 -18 L14.7 -18 L14.8 -16 L-14.8 -16Z" fill="#FDBA74" />
              <path d="M-14.5 14 L14.5 14" stroke="#4B5563" strokeWidth=".8" /><path d="M-14.4 21 L14.4 21" stroke="#4B5563" strokeWidth=".8" />
              <ellipse cx="-6.5" cy="-24" rx="2.6" ry="17" fill="#fff" opacity=".2" />
              <circle cx="0" cy="-32" r="5" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" /><circle cx="0" cy="-32" r="3.2" fill="#38BDF8" /><circle cx="-1" cy="-33" r="1" fill="#fff" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

/** Soft animated shapes behind page headings. */
export function Blobs() {
  return <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
}
