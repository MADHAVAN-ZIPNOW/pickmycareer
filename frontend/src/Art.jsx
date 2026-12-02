import React from 'react'

export const CL_ICON = { tech: '💻', health: '🩺', biz: '📊', design: '🎨', media: '🎬', law: '⚖️', gov: '🏛️', edu: '🎓', eng: '⚙️', sci: '🔬', agri: '🌱', entre: '🚀' }
export const CL_GRAD = {
  tech: ['#4F46E5', '#06B6D4'], health: ['#059669', '#34D399'], biz: ['#D97706', '#FBBF24'], design: ['#DB2777', '#F472B6'], media: ['#7C3AED', '#C084FC'], law: ['#1E3A8A', '#60A5FA'],
  gov: ['#0F766E', '#5EEAD4'], edu: ['#EA580C', '#FDBA74'], eng: ['#475569', '#94A3B8'], sci: ['#2563EB', '#67E8F9'], agri: ['#15803D', '#86EFAC'], entre: ['#DC2626', '#FCA5A5'],
}

/** Winding "career road" with milestones, drawn as an animated SVG. `step` 0-3 lights up milestones. */
export function RoadArt({ step = 0 }) {
  const stops = [[60, 520, '🧭'], [170, 390, '💡'], [70, 250, '🧩'], [170, 120, '🎯']]
  return (
    <div className="sart sart-left" aria-hidden="true">
      <svg viewBox="0 0 240 620" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6366F1" /><stop offset=".55" stopColor="#A78BFA" /><stop offset="1" stopColor="#FDE68A" /></linearGradient>
        </defs>
        <rect width="240" height="620" fill="url(#sky)" />
        <circle cx="190" cy="60" r="34" fill="#FEF08A" opacity=".95" className="sun" />
        <g fill="#fff" opacity=".8"><ellipse cx="50" cy="80" rx="34" ry="12" className="cloud" /><ellipse cx="85" cy="70" rx="24" ry="10" className="cloud" /><ellipse cx="170" cy="190" rx="30" ry="10" className="cloud c2" /></g>
        <path d="M0 560 Q120 520 240 570 L240 620 L0 620Z" fill="#34D399" opacity=".85" />
        <path d="M60 560 C 30 480, 200 450, 170 390 S 30 300, 70 250 S 200 190, 170 120 S 120 60, 130 20" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" opacity=".5" />
        <path d="M60 560 C 30 480, 200 450, 170 390 S 30 300, 70 250 S 200 190, 170 120 S 120 60, 130 20" fill="none" stroke="#312E81" strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" className="dash" />
        {stops.map(([x, y, e], i) => (
          <g key={i} className={'stop' + (i <= step ? ' on' : '')}>
            <circle cx={x} cy={y} r="24" fill={i <= step ? '#fff' : 'rgba(255,255,255,.55)'} stroke="#312E81" strokeWidth="3" />
            <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize="22">{e}</text>
          </g>))}
        <text x="120" y="598" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064E3B">Your journey ➜</text>
      </svg>
    </div>
  )
}

const FLOAT = ['💻', '🩺', '⚖️', '🎨', '🚀', '🔬', '🎓', '⚙️', '📊', '🌱']
/** Floating career icons + a short encouragement. */
export function IconsArt({ tip, count, total }) {
  return (
    <div className="sart sart-right" aria-hidden="true">
      <div className="bubbles">{FLOAT.map((e, i) => <span key={i} style={{ '--d': i * 0.55 + 's', '--x': (i % 2 ? 62 : 14) + (i % 3) * 8 + '%', '--y': 6 + i * 9.2 + '%' }}>{e}</span>)}</div>
      <div className="tipbox"><small>{count}/{total}</small><p>{tip}</p></div>
    </div>
  )
}

/** Soft animated shapes behind page headings. */
export function Blobs() {
  return <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
}
