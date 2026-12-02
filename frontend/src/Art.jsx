import React from 'react'

export const CL_ICON = { tech: '💻', health: '🩺', biz: '📊', design: '🎨', media: '🎬', law: '⚖️', gov: '🏛️', edu: '🎓', eng: '⚙️', sci: '🔬', agri: '🌱', entre: '🚀' }
export const CL_GRAD = {
  tech: ['#4F46E5', '#06B6D4'], health: ['#059669', '#34D399'], biz: ['#D97706', '#FBBF24'], design: ['#DB2777', '#F472B6'], media: ['#7C3AED', '#C084FC'], law: ['#1E3A8A', '#60A5FA'],
  gov: ['#0F766E', '#5EEAD4'], edu: ['#EA580C', '#FDBA74'], eng: ['#475569', '#94A3B8'], sci: ['#2563EB', '#67E8F9'], agri: ['#15803D', '#86EFAC'], entre: ['#DC2626', '#FCA5A5'],
}

const Tick = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>

/** Left panel: photo + what the student gets. Plain, professional, no animation. */
export function BenefitsPanel({ ta }) {
  const items = ta
    ? ['உனக்கான 14 பகுதி தொழில் அறிக்கை', 'உனக்குப் பொருந்தும் 8 தொழில்கள்', 'உன் பிரிவுக்கான வழிகாட்டல்', '6 மாத செயல் திட்டம்', 'முற்றிலும் இலவசம்']
    : ['Personal 14-section career report', 'Top 8 careers matched to you', 'Guidance for your own stream', '6-month action plan', '100% free']
  return (
    <div className="sp">
      <img src="/hero.jpg" alt="" className="sp-photo" />
      <h4>{ta ? 'இந்த மதிப்பீட்டில் உனக்குக் கிடைப்பவை' : 'What you get'}</h4>
      <ul className="sp-list">{items.map((x) => <li key={x}><span><Tick /></span>{x}</li>)}</ul>
      <p className="sp-note">🔒 {ta ? 'உன் பதில்கள் பாதுகாப்பானவை. வழிகாட்டலுக்கு மட்டுமே பயன்படும்.' : 'Your answers are private and used only for your guidance.'}</p>
    </div>
  )
}

/** Right panel: live progress by section + a tip. */
export function ProgressPanel({ sections, secIdx, answered, total, tip, ta }) {
  const pct = Math.round((answered / total) * 100), r = 38, c = 2 * Math.PI * r
  return (
    <div className="sp">
      <h4>{ta ? 'உன் முன்னேற்றம்' : 'Your progress'}</h4>
      <div className="sp-ring">
        <svg width="108" height="108" viewBox="0 0 108 108"><circle cx="54" cy="54" r={r} fill="none" stroke="#E2E8F0" strokeWidth="10" />
          <circle cx="54" cy="54" r={r} fill="none" stroke="#6366F1" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(pct / 100) * c} ${c}`} transform="rotate(-90 54 54)" style={{ transition: 'stroke-dasharray .4s' }} />
          <text x="54" y="54" textAnchor="middle" dominantBaseline="central" fontWeight="800" fontSize="22" fill="#312E81">{pct}%</text></svg>
        <small>{answered} / {total} {ta ? 'பதில்கள்' : 'answered'}</small>
      </div>
      <ol className="sp-steps">{sections.map((s, k) => (
        <li key={s.key} className={k < secIdx ? 'done' : k === secIdx ? 'on' : ''}><span>{k < secIdx ? <Tick /> : k + 1}</span>{s.label}</li>))}</ol>
      <p className="sp-tip">💡 {tip}</p>
    </div>
  )
}

/** Soft animated shapes behind page headings. */
export function Blobs() {
  return <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
}
