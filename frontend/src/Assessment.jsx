import React, { useEffect, useRef, useState } from 'react'
import { api } from './api.js'
import { Report } from './Report.jsx'

const SECTION_INFO = {
  Orientation: ['🧭', 'How you like to work'],
  Interest: ['💡', 'What you enjoy'],
  Personality: ['🧩', 'How you think and act'],
  Aptitude: ['🎯', 'What you are good at'],
}
const DRAFT = 'cp_assess_draft'
const load = () => { try { return JSON.parse(localStorage.getItem(DRAFT)) || null } catch { return null } }
const save = (d) => { try { localStorage.setItem(DRAFT, JSON.stringify(d)) } catch {} }
const clear = () => { try { localStorage.removeItem(DRAFT) } catch {} }

export function QuizPage({ onClose }) {
  const [qs, setQs] = useState(null)
  const draft = useRef(load()).current
  const [stage, setStage] = useState('intro') // intro | ask | busy | done
  const [prof, setProf] = useState(draft?.prof || { stream: '', marks: '', family: '', concerns: '' })
  const [i, setI] = useState(draft?.i || 0)
  const [ans, setAns] = useState(draft?.ans || {})
  const [rep, setRep] = useState(null)
  const [err, setErr] = useState('')
  const [loadingOld, setLoadingOld] = useState(false)

  useEffect(() => { window.scrollTo(0, 0) }, [stage, i])
  useEffect(() => { api('/quiz/questions').then(setQs).catch((e) => setErr(e.message)) }, [])
  useEffect(() => { if (stage === 'ask') save({ prof, i, ans }) }, [stage, prof, i, ans])

  const submit = async (a) => {
    setStage('busy'); setErr('')
    try { setRep(await api('/quiz/submit', { method: 'POST', body: { answers: a, profile: prof } })); clear(); setStage('done') }
    catch (e) { setErr(e.message); setStage('ask') }
  }
  const pick = (v) => {
    const a = { ...ans, [qs[i].id]: v }; setAns(a)
    if (i + 1 < qs.length) setI(i + 1); else submit(a)
  }
  const oldReport = async () => {
    setLoadingOld(true); setErr('')
    try { setRep(await api('/quiz/report')); setStage('done') } catch (e) { setErr(e.message) } finally { setLoadingOld(false) }
  }
  const restart = () => { clear(); setAns({}); setI(0); setRep(null); setStage('intro') }
  const q = qs && qs[i]
  const set = (k) => (e) => setProf({ ...prof, [k]: e.target.value })
  const answered = Object.keys(ans).length
  const sections = qs ? [...new Set(qs.map((x) => x.section))] : []

  return (
    <div className="apage">
      <header className="abar no-print">
        <button className="abtn" onClick={onClose}>← Back to home</button>
        <div className="abrand"><img src="/logo.png" alt="" width="34" height="35" /><b>Career Assessment</b></div>
        {stage === 'ask' ? <span className="acount">{answered}/100 answered</span> : <span />}
      </header>

      <main className={'amain' + (stage === 'done' ? ' wide' : '')}>
        {err && <div className="err" role="alert">⚠ {err}</div>}
        {!qs && !err && <p className="acenter"><span className="spin" style={{ borderColor: 'var(--acc)', borderTopColor: 'transparent' }} /> Loading…</p>}

        {qs && stage === 'intro' && (
          <div className="acard">
            <h1>Find the careers that fit you</h1>
            <p className="alead">100 short questions · about 15 minutes · no right or wrong answers. At the end you get your personal career report.</p>
            <div className="asteps">
              {sections.map((s) => <div key={s}><span>{SECTION_INFO[s][0]}</span><b>{s}</b><small>{SECTION_INFO[s][1]}</small></div>)}
            </div>
            <h3>A little about you <small>(all optional)</small></h3>
            <div className="aform">
              <label>Current stream / subjects<select className="inp" value={prof.stream} onChange={set('stream')}><option value="">Select</option><option>Science</option><option>Commerce</option><option>Arts</option><option>Other</option><option>Not decided yet</option></select></label>
              <label>Marks or academic performance<input className="inp" value={prof.marks} onChange={set('marks')} maxLength={100} placeholder="e.g. 72% / average" /></label>
              <label className="full">Family expectations<input className="inp" value={prof.family} onChange={set('family')} maxLength={200} placeholder="e.g. They want me to become an engineer" /></label>
              <label className="full">Career concerns or confusion<input className="inp" value={prof.concerns} onChange={set('concerns')} maxLength={200} placeholder="e.g. I like many things and cannot choose" /></label>
            </div>
            <div className="abtns">
              {draft && answered > 0 && <button className="btn b-out" onClick={() => setStage('ask')}>Continue where I left off ({answered}/100)</button>}
              <button className="btn b-ok" onClick={() => { clear(); setAns({}); setI(0); setStage('ask') }}>{draft && answered > 0 ? 'Start again' : 'Start the assessment'}</button>
              <button className="btn b-out" disabled={loadingOld} onClick={oldReport}>{loadingOld ? 'Loading…' : 'View my last report'}</button>
            </div>
          </div>)}

        {q && stage === 'ask' && (
          <div className="acard">
            <div className="atabs">{sections.map((s) => <span key={s} className={s === q.section ? 'on' : qs.findIndex((x) => x.section === s) < i ? 'done' : ''}>{SECTION_INFO[s][0]} {s}</span>)}</div>
            <div className="ameta"><span>Question {i + 1} of {qs.length}</span><span>{Math.round((i / qs.length) * 100)}%</span></div>
            <div className="prog"><div style={{ width: (i / qs.length) * 100 + '%' }} /></div>
            <h2 className="aq">{q.text}</h2>
            <div className={'aopts ' + q.type}>
              {q.options.map((o, k) => <button key={k} className={ans[q.id] === k ? 'sel' : ''} onClick={() => pick(k)}><i>{q.type === 'scale' ? k + 1 : String.fromCharCode(65 + k)}</i>{o}</button>)}
            </div>
            <div className="abtns"><button className="btn b-out" disabled={i === 0} onClick={() => setI(i - 1)}>← Back</button>
              {ans[q.id] !== undefined && i + 1 < qs.length && <button className="btn b-out" onClick={() => setI(i + 1)}>Next →</button>}</div>
          </div>)}

        {stage === 'busy' && <div className="acard acenter"><span className="spin" style={{ borderColor: 'var(--acc)', borderTopColor: 'transparent' }} /> <h2>Preparing your report…</h2></div>}
        {stage === 'done' && rep && <Report rep={rep} onRetake={restart} onHome={onClose} />}
      </main>
    </div>
  )
}
