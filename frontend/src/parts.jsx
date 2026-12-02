import React, { useEffect, useState } from 'react'
import { api, setToken } from './api.js'
import { t, tr } from './lang.js'

export const B = ({ ta, en }) => (<><span className="ta">{ta}</span><span className="en">{en}</span></>)

export function AuthModal({ onClose, onAuthed, toast }) {
  const [tab, setTab] = useState('s')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); setErr('')
    if (tab === 's') {
      if (!v.name.trim()) return setErr(t('உன் பெயரை உள்ளிடு.', 'Please enter your name.'))
      if (!/^[6-9]\d{9}$/.test(v.mob)) return setErr(t('சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடு.', 'Please enter a valid 10-digit mobile number.'))
      if (!v.cls) return setErr(t('உன் வகுப்பைத் தேர்ந்தெடு.', 'Please choose your class.'))
      if (v.pw.length < 6) return setErr(t('கடவுச்சொல் குறைந்தது 6 எழுத்துகள் வேண்டும்.', 'Password needs at least 6 characters.'))
    } else if (!v.id.trim() || !v.pw) return setErr(t('மொபைல்/மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடு.', 'Please enter mobile/email and password.'))
    setBusy(true)
    try {
      const r = tab === 's'
        ? await api('/auth/signup', { method: 'POST', body: { name: v.name, mobile: v.mob, village: v.vil, qualification: v.cls, password: v.pw } })
        : await api('/auth/login', { method: 'POST', body: { id: v.id, password: v.pw } })
      setToken(r.token); onAuthed(r.user)
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <div className="ov show" onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-labelledby="authT">
      <div className="modal auth">
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <aside className="auth-side">
        <div className="auth-head">
          <img src="/logo.png" alt="" width="64" height="66" />
          <div>
            <h2 id="authT">{t('உன் எதிர்காலத்திற்கு சேர்', 'Join Your Future')}</h2>
            <p>{tab === 's' ? t('இலவசக் கணக்கு — 1 நிமிடத்தில்', 'Free account — takes 1 minute') : t('மீண்டும் வரவேற்கிறோம்!', 'Welcome back!')}</p>
          </div>
        </div>
          <p className="priv">🔒 {t('உன் தகவல் பாதுகாப்பானது. சிறந்த தொழில் வழிகாட்டலுக்கு மட்டுமே பயன்படுத்துவோம்.', 'Your information is safe. We use it only to give you better career guidance.')}</p>
        </aside>
        <div className="auth-main">
        <div className="tabs"><button className={tab === 's' ? 'on' : ''} onClick={() => { setTab('s'); setErr('') }}>{t('பதிவு', 'Sign Up')}</button><button className={tab === 'l' ? 'on' : ''} onClick={() => { setTab('l'); setErr('') }}>{t('உள்நுழை', 'Login')}</button></div>
        <form className={'form ' + (tab === 's' ? 'su' : 'lg')} onSubmit={submit} noValidate key={tab}>
          {tab === 's' ? (<>
            <label>{t('பெயர்', 'Name')}<input className="inp" name="name" autoComplete="name" placeholder={t("உன் பெயர்", "Your name")} autoFocus /></label>
            <label>{t('மொபைல் எண்', 'Mobile Number')}<input className="inp" name="mob" type="tel" placeholder="98765 43210" inputMode="numeric" maxLength={10} autoComplete="tel" /></label>
            <label>{t('ஊர், மாவட்டம்', 'Village, District')}<input className="inp" name="vil" placeholder={t("எ.கா. சிவராமபுரம், சேலம்", "e.g. Sivaramapuram, Salem")} /></label>
            <label>{t('வகுப்பு / கல்வித் தகுதி', 'Class or Qualification')}<select className="inp" name="cls"><option value="">{t('தேர்ந்தெடு…', 'Select…')}</option><option value="10th">{t('10-ஆம் வகுப்பு', '10th')}</option><option value="12th">{t('12-ஆம் வகுப்பு', '12th')}</option><option value="Diploma">{t('டிப்ளமா', 'Diploma')}</option><option value="Degree">{t('பட்டப்படிப்பு', 'Degree')}</option><option value="Other">{t('மற்றவை', 'Other')}</option></select></label>
            <label>{t('கடவுச்சொல்', 'Password')}<input className="inp" name="pw" type="password" autoComplete="new-password" placeholder={t("குறைந்தது 6 எழுத்துகள்", "At least 6 characters")} /></label>
          </>) : (<>
            <label>{t('மொபைல் அல்லது மின்னஞ்சல்', 'Mobile or Email')}<input className="inp" name="id" autoComplete="username" autoFocus /></label>
            <label>{t('கடவுச்சொல்', 'Password')}<input className="inp" name="pw" type="password" autoComplete="current-password" /></label>
          </>)}
          <div className="err" role="alert">{err}</div>
          <button className={'btn ' + (tab === 's' ? 'b-ok' : 'b-pri')} style={{ minHeight: 54 }} type="submit" disabled={busy}>
            {busy ? <><span className="spin" /> {t('காத்திரு…', 'Please wait…')}</> : tab === 's' ? t('இலவசக் கணக்கு உருவாக்கு', 'Create Free Account') : t('உள்நுழை', 'Login')}
          </button>
          {tab === 'l' && <a href="#" style={{ textAlign: 'center', color: 'var(--acc)', fontWeight: 600, padding: 8 }} onClick={(e) => { e.preventDefault(); toast(t('கடவுச்சொல் மீட்பு விரைவில் சேர்க்கப்படும்.', 'Password reset will be added soon.')) }}>{t('கடவுச்சொல் மறந்துவிட்டதா?', 'Forgot Password?')}</a>}
        </form>
        <div className="or">{t('— அல்லது —', '— or —')}</div>
        <button className="gbtn" onClick={() => toast(t('Google உள்நுழைவு விரைவில் வரும். இப்போது மொபைல் பதிவைப் பயன்படுத்து.', 'Google login will be connected soon. Please use mobile sign up for now.'))}>
          <svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" /><path fill="#FBBC05" d="M10.4 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.9-4.7l-7.8-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.8-6.1z" /><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2 1.4-4.7 2.3-7.7 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
          {t('Google மூலம் தொடர்', 'Continue with Google')}
        </button>
        </div>
      </div>
    </div>
  )
}


import { Report } from './Report.jsx'

export function Quiz({ onClose }) {
  const [qs, setQs] = useState(null)
  const [stage, setStage] = useState('intro') // intro | ask | busy | done
  const [prof, setProf] = useState({ stream: '', marks: '', family: '', concerns: '' })
  const [i, setI] = useState(0)
  const [ans, setAns] = useState({})
  const [rep, setRep] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => { api('/quiz/questions').then(setQs).catch((e) => setErr(e.message)) }, [])
  const submit = async (a) => {
    setStage('busy'); setErr('')
    try { setRep(await api('/quiz/submit', { method: 'POST', body: { answers: a, profile: prof } })); setStage('done') }
    catch (e) { setErr(e.message); setStage('ask') }
  }
  const pick = (v) => {
    const a = { ...ans, [qs[i].id]: v }; setAns(a)
    if (i + 1 < qs.length) setI(i + 1); else submit(a)
  }
  const q = qs && qs[i]
  const set = (k) => (e) => setProf({ ...prof, [k]: e.target.value })
  return (
    <div className="ov show" role="dialog" aria-modal="true">
      <div className={'modal big' + (stage === 'done' ? ' rep' : '')}><button className="x" onClick={onClose} aria-label="Close">✕</button>
        {err && <div className="err" role="alert">⚠ {err}</div>}
        {!qs && !err && <p><span className="spin" style={{ borderColor: 'var(--acc)', borderTopColor: 'transparent' }} /> {t('ஏற்றுகிறது…', 'Loading…')}</p>}
        {qs && stage === 'intro' && (<>
          <h2>🧠 {t('திறன் மதிப்பீடு', 'Career Assessment')}</h2>
          <p className="sub" style={{ marginBottom: 14 }}>{t('100 கேள்விகள் · சுமார் 15 நிமிடம். சரி/தவறு இல்லை. உண்மையாகப் பதில் சொல்.', '100 questions · about 15 minutes. There are no right or wrong answers. Answer honestly. At the end you get a personal career report.')}</p>
          <div className="form">
            <label>{t('தற்போதைய பிரிவு', 'Current stream / subjects')}<select className="inp" value={prof.stream} onChange={set('stream')}><option value="">{t('தேர்ந்தெடு (விருப்பம்)', 'Select (optional)')}</option><option>Science</option><option>Commerce</option><option>Arts</option><option>Other</option><option>Not decided yet</option></select></label>
            <label>{t('மதிப்பெண் (விருப்பம்)', 'Marks or academic performance (optional)')}<input className="inp" value={prof.marks} onChange={set('marks')} maxLength={100} placeholder="e.g. 72% / average" /></label>
            <label>{t('குடும்ப எதிர்பார்ப்பு (விருப்பம்)', 'Family expectations (optional)')}<input className="inp" value={prof.family} onChange={set('family')} maxLength={200} placeholder="e.g. They want me to become an engineer" /></label>
            <label>{t('தொழில் குறித்த கவலை (விருப்பம்)', 'Career concerns or confusion (optional)')}<input className="inp" value={prof.concerns} onChange={set('concerns')} maxLength={200} placeholder="e.g. I like many things and cannot choose" /></label>
            <button className="btn b-ok" onClick={() => setStage('ask')}>{t('தொடங்கு', 'Start the assessment')}</button>
          </div></>)}
        {q && stage === 'ask' && (<>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, color: 'var(--mut)' }}><span>{q.section} · {t('கேள்வி', 'Question')} {i + 1} / {qs.length}</span><span>{Math.round((i / qs.length) * 100)}%</span></div>
          <div className="prog"><div style={{ width: (i / qs.length) * 100 + '%' }} /></div>
          <div className="qtxt" style={{ fontSize: 22, margin: '18px 0' }}>{q.text}</div>
          <div className={'ans ' + (q.type === 'scale' ? 'five' : 'pick')}>
            {q.options.map((o, k) => <button key={k} className={ans[q.id] === k ? 'sel' : ''} onClick={() => pick(k)}>{o}</button>)}
          </div>
          <button className="btn b-out" style={{ marginTop: 16, minHeight: 44 }} disabled={i === 0} onClick={() => setI(i - 1)}>← {t('பின்', 'Back')}</button></>)}
        {stage === 'busy' && <p style={{ padding: 30, textAlign: 'center' }}><span className="spin" style={{ borderColor: 'var(--acc)', borderTopColor: 'transparent' }} /> {t('உன் அறிக்கையை உருவாக்குகிறோம்…', 'Preparing your report…')}</p>}
        {stage === 'done' && rep && <Report rep={rep} />}
      </div>
    </div>
  )
}
