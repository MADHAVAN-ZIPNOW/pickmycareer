import React, { useEffect, useMemo, useRef, useState } from 'react'
import { api } from './api.js'
import { t } from './lang.js'
import { Report } from './Report.jsx'
import { BenefitsPanel, ProgressPanel, Blobs } from './Art.jsx'

const SECTION_INFO = {
  Orientation: ['🧭', 'How you like to work', 'நீ எப்படி வேலை செய்ய விரும்புகிறாய்'],
  Interest: ['💡', 'What you enjoy', 'உனக்கு எது பிடிக்கும்'],
  Personality: ['🧩', 'How you think and act', 'நீ எப்படி யோசிக்கிறாய், நடந்துகொள்கிறாய்'],
  Aptitude: ['🎯', 'What you are good at', 'நீ எதில் திறமையானவன்/ள்'],
  'Your Stream': ['🎓', 'Questions for your stream', 'உன் பிரிவுக்கான கேள்விகள்'],
}
const TIPS = {
  Orientation: ['There are no right or wrong answers. Pick what feels most like you.', 'சரி, தவறு என்று எதுவும் இல்லை. உனக்கு மிகவும் பொருந்துவதைத் தேர்ந்தெடு.'],
  Interest: ['Imagine you are free to choose. What would you really enjoy doing?', 'நீ விரும்பியதைத் தேர்ந்தெடுக்கலாம் என்றால், எதைச் செய்ய ஆசைப்படுவாய்?'],
  Personality: ['Answer how you really are, not how you think you should be.', 'நீ உண்மையில் எப்படி இருக்கிறாயோ அப்படிப் பதில் சொல்.'],
  Aptitude: ['Be honest about your skills today. Skills can always be improved.', 'இன்று உன் திறன்களைப் பற்றி உண்மையாகச் சொல். திறன்களை எப்போதும் வளர்க்கலாம்.'],
  'Your Stream': ['Almost there! These questions are about your own stream.', 'கிட்டத்தட்ட முடிந்துவிட்டது! இவை உன் பிரிவு பற்றிய கேள்விகள்.'],
}
const STREAMS = ['Science', 'Commerce', 'Arts', 'Diploma', 'ITI', 'Not decided yet']
const STREAM_TA = { Science: 'அறிவியல்', Commerce: 'வணிகவியல்', Arts: 'கலை', Diploma: 'டிப்ளமா', ITI: 'ITI', 'Not decided yet': 'இன்னும் முடிவு செய்யவில்லை' }
const DRAFT = 'cp_assess_draft_v2'
const load = () => { try { return JSON.parse(localStorage.getItem(DRAFT)) || null } catch { return null } }
const save = (d) => { try { localStorage.setItem(DRAFT, JSON.stringify(d)) } catch {} }
const clear = () => { try { localStorage.removeItem(DRAFT) } catch {} }

export function QuizPage({ onClose, lang, setLang }) {
  const [qs, setQs] = useState(null)
  const draft = useRef(load()).current
  const [stage, setStage] = useState('intro') // intro | ask | busy | done
  const [prof, setProf] = useState(draft?.prof || { stream: '', subjects: '', marks: '', family: '', concerns: '' })
  const [i, setI] = useState(draft?.i || 0)
  const [ans, setAns] = useState(draft?.ans || {})
  const [rep, setRep] = useState(null)
  const [err, setErr] = useState('')
  const [busyLoad, setBusyLoad] = useState(false)
  const ta = lang === 'ta'

  // the home page locks scrolling on <html>/<body>; this page must scroll
  useEffect(() => { document.documentElement.classList.add('apage-on'); return () => document.documentElement.classList.remove('apage-on') }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [stage, i])
  useEffect(() => { if (stage === 'ask') save({ prof, i, ans }) }, [stage, prof, i, ans])

  const canResume = !!draft && draft.prof?.stream === prof.stream && Object.keys(draft.ans || {}).length > 0
  const begin = async (fresh) => {
    setBusyLoad(true); setErr('')
    try {
      const list = await api('/quiz/questions', { params: { stream: prof.stream } })
      setQs(list)
      if (fresh) { clear(); setAns({}); setI(0) }
      setStage('ask')
    } catch (e) { setErr(e.message) } finally { setBusyLoad(false) }
  }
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
    setBusyLoad(true); setErr('')
    try { setRep(await api('/quiz/report')); setStage('done') } catch (e) { setErr(e.message) } finally { setBusyLoad(false) }
  }
  const restart = () => { clear(); setAns({}); setI(0); setRep(null); setQs(null); setStage('intro') }
  const set = (k) => (e) => setProf({ ...prof, [k]: e.target.value })
  const q = qs && qs[i]
  const sections = useMemo(() => (qs ? [...new Set(qs.map((x) => x.section))] : []), [qs])
  const secIdx = q ? sections.indexOf(q.section) : 0
  const total = prof.stream && prof.stream !== 'Not decided yet' ? 130 : 100
  const answered = Object.keys(ans).length
  const side = stage === 'ask' || stage === 'intro'

  return (
    <div className="apage">
      <header className="abar no-print">
        <button className="abtn" onClick={onClose}>← {t('முகப்புக்குத் திரும்பு', 'Back to home')}</button>
        <div className="abrand"><img src="/logo.png" alt="" width="34" height="35" /><b>{t('தொழில் மதிப்பீடு', 'Career Assessment')}</b></div>
        <div className="abar-r">
          {stage === 'ask' && <span className="acount">{answered}/{qs.length}</span>}
          <button className="alang" onClick={() => setLang(ta ? 'en' : 'ta')} aria-label="Language">{ta ? 'English' : 'தமிழ்'}</button>
        </div>
      </header>

      <div className={'alayout' + (side ? ' withside' : '')}>
        {side && <aside className="aside"><BenefitsPanel ta={ta} /></aside>}

        <main className={'amain' + (stage === 'done' ? ' wide' : '')}>
          {err && <div className="err" role="alert">⚠ {err}</div>}

          {stage === 'intro' && (
            <div className="acard intro">
              <Blobs />
              <div className="ahero">
                <div>
                  <span className="abadge">✨ {t('இலவசம் · 15–20 நிமிடம்', 'Free · 15–20 minutes')}</span>
                  <h1>{t('உனக்குப் பொருந்தும் தொழில்களைக் கண்டுபிடி', 'Find the careers that fit you')}</h1>
                  <p className="alead">{t('சரி, தவறு இல்லாத கேள்விகள். முடிவில் உனக்கான தொழில் அறிக்கை கிடைக்கும்.', 'Simple questions with no right or wrong answers. At the end you get your personal career report.')}</p>
                </div>
                <img src="/hero.jpg" alt="" className="ahero-img" />
              </div>
              <div className="asteps">
                {['Orientation', 'Interest', 'Personality', 'Aptitude'].map((s) => <div key={s}><span>{SECTION_INFO[s][0]}</span><b>{ta ? SECTION_INFO[s][2] : s}</b><small>{ta ? '' : SECTION_INFO[s][1]}</small></div>)}
              </div>
              <h3>{t('உன்னைப் பற்றி சில தகவல்கள்', 'A little about you')} <small>({t('விருப்பம்', 'optional')})</small></h3>
              <div className="aform">
                <label className="full">{t('தற்போதைய பிரிவு', 'Your current stream')}
                  <div className="chipsel">{STREAMS.map((s) => <button type="button" key={s} className={prof.stream === s ? 'on' : ''} onClick={() => setProf({ ...prof, stream: s })}>{ta ? STREAM_TA[s] : s}</button>)}</div>
                  <small className="hint">{t('பிரிவைத் தேர்ந்தெடுத்தால் உன் பிரிவுக்கான 30 கூடுதல் கேள்விகள் வரும் (மொத்தம் 130).', 'If you choose a stream, you get 30 extra questions made for it (130 in total).')}</small></label>
                <label>{t('படிக்கும் பாடங்கள்', 'Subjects you study')}<input className="inp" value={prof.subjects} onChange={set('subjects')} maxLength={200} placeholder="e.g. Maths, Physics, Chemistry" /></label>
                <label>{t('மதிப்பெண்', 'Marks or academic performance')}<input className="inp" value={prof.marks} onChange={set('marks')} maxLength={100} placeholder="e.g. 72% / average" /></label>
                <label>{t('குடும்ப எதிர்பார்ப்பு', 'Family expectations')}<input className="inp" value={prof.family} onChange={set('family')} maxLength={200} placeholder="e.g. They want me to become an engineer" /></label>
                <label>{t('தொழில் குறித்த கவலை', 'Career concerns or confusion')}<input className="inp" value={prof.concerns} onChange={set('concerns')} maxLength={200} placeholder="e.g. I like many things and cannot choose" /></label>
              </div>
              <div className="abtns">
                <button className="btn b-ok" disabled={busyLoad} onClick={() => begin(true)}>{busyLoad ? '…' : canResume ? t('மீண்டும் தொடங்கு', 'Start again') : t(`மதிப்பீட்டைத் தொடங்கு (${total} கேள்விகள்)`, `Start the assessment (${total} questions)`)}</button>
                {canResume && <button className="btn b-pri" disabled={busyLoad} onClick={() => begin(false)}>{t('விட்ட இடத்திலிருந்து தொடரு', 'Continue where I left off')} ({answered})</button>}
                <button className="btn b-out" disabled={busyLoad} onClick={oldReport}>{t('என் கடைசி அறிக்கை', 'View my last report')}</button>
              </div>
            </div>)}

          {q && stage === 'ask' && (
            <div className="acard">
              <div className="atabs">{sections.map((s, k) => <span key={s} className={k === secIdx ? 'on' : k < secIdx ? 'done' : ''}>{SECTION_INFO[s][0]} {ta ? (qs.find((x) => x.section === s).section_ta) : s}</span>)}</div>
              <div className="ameta"><span>{t('கேள்வி', 'Question')} {q.no} / {qs.length}</span><span>{Math.round((i / qs.length) * 100)}%</span></div>
              <div className="prog"><div style={{ width: (i / qs.length) * 100 + '%' }} /></div>
              <h2 className="aq">{ta && q.ta ? q.ta : q.text}</h2>
              <div className={'aopts ' + q.style}>
                {q.options.map((o, k) => <button key={k} className={ans[q.id] === k ? 'sel' : ''} onClick={() => pick(k)}><i>{q.style === 'pick' ? String.fromCharCode(65 + k) : k + 1}</i>{ta && o.ta ? o.ta : o.en}</button>)}
              </div>
              <div className="abtns"><button className="btn b-out" disabled={i === 0} onClick={() => setI(i - 1)}>← {t('பின்', 'Back')}</button>
                {ans[q.id] !== undefined && i + 1 < qs.length && <button className="btn b-out" onClick={() => setI(i + 1)}>{t('அடுத்து', 'Next')} →</button>}</div>
            </div>)}

          {stage === 'busy' && <div className="acard acenter"><span className="spin" style={{ borderColor: 'var(--acc)', borderTopColor: 'transparent' }} /> <h2>{t('உன் அறிக்கையைத் தயாரிக்கிறோம்…', 'Preparing your report…')}</h2></div>}
          {stage === 'done' && rep && <Report rep={rep} onRetake={restart} onHome={onClose} />}
        </main>

        {side && <aside className="aside"><ProgressPanel ta={ta} sections={sections.length ? sections.map((k) => ({ key: k, label: ta ? SECTION_INFO[k][2] : k })) : ['Orientation', 'Interest', 'Personality', 'Aptitude'].map((k) => ({ key: k, label: ta ? SECTION_INFO[k][2] : k }))} secIdx={stage === 'ask' ? secIdx : -1} answered={answered} total={total} tip={stage === 'ask' && q ? TIPS[q.section][ta ? 1 : 0] : t('உன் எதிர்காலம் ஒரு சிறிய படியில் தொடங்குகிறது.', 'Your future starts with one small step.')} /></aside>}
      </div>
    </div>
  )
}
