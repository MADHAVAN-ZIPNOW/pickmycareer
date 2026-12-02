import React, { useEffect, useRef } from 'react'
import { CL_ICON, CL_GRAD } from './Art.jsx'

const COLORS = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#06B6D4', '#EF4444', '#3B82F6', '#84CC16', '#F97316', '#14B8A6', '#A855F7']
const tone = (p) => (p >= 70 ? '#10B981' : p >= 50 ? '#6366F1' : p >= 35 ? '#F59E0B' : '#94A3B8')
const FIT_CLASS = { match: 'fit-m', cross: 'fit-c', bridge: 'fit-b', open: 'fit-o' }

function Ring({ pct, size = 84, color, label }) {
  const r = size / 2 - 7, c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${pct}%`} className="ring">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(148,163,184,.3)" strokeWidth="9" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color || tone(pct)} strokeWidth="9" strokeLinecap="round" className="ring-fg"
        style={{ '--len': c, '--val': (pct / 100) * c }} strokeDasharray={`${(pct / 100) * c} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontWeight="800" fontSize={size / 4.2} fill="currentColor">{label ?? pct + '%'}</text>
    </svg>
  )
}

function Radar({ items }) {
  const n = items.length, R = 98, cx = 200, cy = 150
  const pt = (i, v) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v] }
  return (
    <svg viewBox="0 0 400 300" className="radar" role="img" aria-label="Aptitude radar chart">
      {[0.25, 0.5, 0.75, 1].map((g) => <polygon key={g} points={items.map((_, i) => pt(i, g).join(',')).join(' ')} fill="none" stroke="#E2E8F0" />)}
      {items.map((_, i) => <line key={i} x1={cx} y1={cy} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="#E2E8F0" />)}
      <polygon points={items.map((it, i) => pt(i, it.pct / 100).join(',')).join(' ')} fill="rgba(99,102,241,.28)" stroke="#6366F1" strokeWidth="2.5" className="radar-poly" />
      {items.map((it, i) => { const [x, y] = pt(i, it.pct / 100); return <circle key={i} cx={x} cy={y} r="4" fill="#6366F1" /> })}
      {items.map((it, i) => { const [x, y] = pt(i, 1.2); return <text key={i} x={x} y={y} fontSize="10.5" fontWeight="600" fill="#475569" textAnchor={x < cx - 8 ? 'end' : x > cx + 8 ? 'start' : 'middle'} dominantBaseline="central">{it.short}</text> })}
    </svg>
  )
}

const SHORT = { 'Logical thinking': 'Logic', Numbers: 'Numbers', 'Speaking & writing': 'Verbal', 'Creativity & visual sense': 'Creative', 'Technical & digital skill': 'Technical',
  'Understanding people': 'People', 'Organising & planning': 'Organising', 'Learning speed & memory': 'Learning', 'Staying calm & adapting': 'Calm', 'Attention to detail': 'Detail' }

const Sec = ({ id, n, title, sub, icon, children }) => (
  <section className="rsec reveal" id={'r' + id}>
    <div className="rsec-h"><span>{icon || n}</span><div><h2><em>{n}.</em> {title}</h2>{sub && <p>{sub}</p>}</div></div>
    {children}
  </section>
)
const List = ({ items, ordered }) => { const L = ordered ? 'ol' : 'ul'; return <L className="rl">{items.map((x, i) => <li key={i}>{x}</li>)}</L> }
const Quote = ({ e }) => <li>“{e.question.replace(/\?$/, '')}?” <b>→ {e.answer}</b></li>

function Career({ c, i }) {
  const [g1, g2] = CL_GRAD[c.cluster_key] || ['#4F46E5', '#8B5CF6']
  const ev = c.evidence
  return (
    <article className="ccard">
      <header style={{ background: `linear-gradient(135deg,${g1},${g2})` }}>
        <span className="cico">{CL_ICON[c.cluster_key]}</span>
        <div><small>#{i + 1} · {c.cluster}</small><b>{c.name}</b></div>
        <div className="cscore"><Ring pct={c.score} size={66} color="#fff" label={c.score + '%'} /></div>
      </header>
      <div className="cbody">
        <div className="ctop">
          <div className="cside">
            <span className={'fitpill ' + FIT_CLASS[c.stream_fit.key]}>{c.stream_fit.fit}</span>
            <h5>Why this fits you</h5><List items={c.why} />
            <h5>Stream compatibility</h5><p>{c.stream_fit.text}</p>
            <div className="step"><b>🚶 Next step:</b> {c.step}</div>
          </div>
          <div className="cside">
            <div className="diff">
              <h5>🧭 How is this different from similar careers?</h5>
              <p><b>{c.name}</b> {c.related.this}.</p>
              {c.related.others.map((o) => <p key={o.name}><b>{o.name}</b> {o.what}.</p>)}
            </div>
            <dl>
              <dt>Required subjects</dt><dd>{c.stream}</dd>
              <dt>Main skills</dt><dd>{c.skills}</dd>
              <dt>Education path in India</dt><dd>{c.path}</dd>
              <dt>Work style</dt><dd>{c.style}</dd>
              <dt>Career growth reality</dt><dd>{c.growth}</dd>
            </dl>
          </div>
        </div>

        <div className="evid">
          <h5>🔎 Answer Evidence</h5>
          <p className="ev-h"><b>Career:</b> {c.name} &nbsp;·&nbsp; <b>Match Score:</b> {c.score}%</p>
          <p className="ev-t">Answers that support this career:</p>
          <div className="ev-row">
            {ev.answers.map((a, k) => (
              <ul className="ev-l" key={k}>
                <li><b>Question:</b> {a.question}</li>
                <li><b>Student answer:</b> {a.answer}</li>
                <li><b>Why it supports this career:</b> {a.why}</li>
              </ul>))}
          </div>
          <div className="ev-row2">
            <div>
              <p className="ev-t">Strengths that support this career:</p>
              {ev.strengths.length ? ev.strengths.map((s, k) => (
                <ul className="ev-l" key={k}><li><b>{s.name}:</b> {s.pct}%</li><li><b>Why it matters:</b> {s.why}</li></ul>))
                : <p className="rsm">None of this career’s main skills are strong yet. See “skills to build” below.</p>}
              {ev.to_build.length > 0 && <p className="rsm"><b>Skills to build:</b> {ev.to_build.map((s) => `${s.name} (${s.pct}%) – ${s.tip}`).join('; ')}.</p>}
            </div>
            <div>
              <p className="ev-t">Personality traits that support this career:</p>
              {ev.traits.length ? ev.traits.map((s, k) => (
                <ul className="ev-l" key={k}><li><b>{s.name}:</b> {s.level}</li><li><b>Why it matters:</b> {s.why}</li></ul>))
                : <p className="rsm">Your traits are still developing for this career. That is fine; they can grow with practice.</p>}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Report({ rep, onRetake, onHome }) {
  const s = rep.sections, sn = s.snapshot
  const root = useRef(null)
  useEffect(() => {
    const els = root.current?.querySelectorAll('.reveal') || []
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0, rootMargin: '0px 0px -4% 0px' })
    els.forEach((e) => io.observe(e))
    // safety net: never leave a section invisible (very tall sections, odd browsers)
    const t = setTimeout(() => els.forEach((e) => e.classList.add('in')), 1800)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [rep])
  const info = [['Class', sn.class], ['Location', sn.location], ['Stream', sn.stream], ['Subjects', sn.subjects], ['Marks', sn.marks]]
  return (
    <div className="report" ref={root}>
      <div className="rhero">
        <div className="rfloat" aria-hidden="true">{['💻', '🩺', '⚖️', '🎨', '🚀', '🔬'].map((e, i) => <span key={i} style={{ '--d': i * 0.7 + 's', left: 6 + i * 16 + '%' }}>{e}</span>)}</div>
        <div className="rhero-main">
          <div className="rhero-txt">
            <small>CAREER GUIDANCE REPORT</small>
            <h1>{sn.name}</h1>
            <p>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · based on {rep.meta.answered} answers</p>
            <div className="no-print rhero-btns">
              <button className="btn rbtn" onClick={() => window.print()}>🖨 Print / Save PDF</button>
              <button className="btn rbtn" onClick={onRetake}>↻ Retake</button>
            </div>
          </div>
          <img src="/hero.jpg" alt="" className="rhero-img" />
        </div>
        <div className="rinfo">{info.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
        <div className="rpod">
          {sn.top_clusters.map((c, i) => (
            <div key={c.name} className={'pod p' + i}><span className="medal">{['🥇', '🥈', '🥉'][i]}</span>
              <Ring pct={c.pct} size={92} color="#fff" /><b>{c.name}</b><small>{['Strongest area', 'Second area', 'Third area'][i]}</small></div>))}
        </div>
      </div>


      <Sec id="1" n="1" icon="🌟" title="Career Snapshot">
        <p className="rlead">{sn.summary}</p>
        {sn.reveal.length > 0 && <><h4>What your answers reveal</h4><ul className="rl">{sn.reveal.map((e, i) => <li key={i}>{e}</li>)}</ul></>}
        <p><b>What your stream supports:</b> {sn.stream_support}</p>
        <div className="rtiles"><div><small>Family expectations</small><b>{sn.family}</b></div><div><small>Concerns</small><b>{sn.concerns}</b></div></div>
        {sn.notes.map((n, i) => <p key={i} className="rnote">ℹ️ {n}</p>)}
      </Sec>

      <Sec id="2" n="2" icon="💪" title="Your Strengths" sub="What you naturally bring to any career">
        <div className="rgrid3">{s.strengths.map((x) => <div className="rtile" key={x.title}><Ring pct={x.pct} size={72} /><div><b>{x.title}</b><p>{x.text}</p><p className="help">💡 {x.helps}</p></div></div>)}</div>
      </Sec>

      <Sec id="3" n="3" icon="💡" title="Your Interest Profile" sub="How strongly each career area attracted you">
        <div className="rbars">{s.interest.bars.map((b, i) => (
          <div key={b.label} className={'rb' + (i < 3 ? ' top' : '')}><span>{b.label}</span><div className="bk"><i style={{ width: b.pct + '%', background: i < 3 ? COLORS[i] : '#CBD5E1' }} /></div><b>{b.pct}%</b></div>))}</div>
        <h4>The answers behind your top areas</h4>
        <div className="rgrid3">{s.interest.areas.map((a) => <div className="rcard" key={a.name}><b>{a.name} · {a.pct}%</b>
          {a.answers.length ? <ul className="rl">{a.answers.map((e, i) => <Quote key={i} e={e} />)}</ul> : <p className="rsm">Built from many small answers.</p>}</div>)}</div>
        <div className="rchips">{s.interest.orientation.map((x) => <span key={x}>{x}</span>)}</div>
      </Sec>

      <Sec id="4" n="4" icon="🧩" title="Your Personality Profile" sub="How you work, decide, handle pressure, lead and prefer to work">
        <List items={s.personality.summary} />
        <div className="rgrid2">{s.personality.bars.map((p) => (
          <div className="rpers" key={p.label}><div className="rpers-h"><b>{p.label}</b><span>{p.level}</span></div>
            <div className="slider"><i style={{ left: `calc(${p.pct}% - 7px)`, background: tone(p.pct) }} /></div><div className="poles"><span>Low</span><span>High</span></div>{p.level !== 'Balanced' && <p>{p.text}</p>}</div>))}</div>
      </Sec>

      <Sec id="5" n="5" icon="🎯" title="Your Aptitude Profile" sub="Based on how you rated yourself. Skills can improve with practice.">
        <div className="rapt">
          <Radar items={s.aptitude.map((a) => ({ pct: a.pct, short: SHORT[a.label] || a.label }))} />
          <div className="rbars">{s.aptitude.map((a) => <div key={a.label} className="rb"><span>{a.label}</span><div className="bk"><i style={{ width: a.pct + '%', background: tone(a.pct) }} /></div><b>{a.pct}%</b></div>)}</div>
        </div>
      </Sec>

      <Sec id="6" n="6" icon="🧭" title="Stream + Career Fitment" sub={'Your stream: ' + s.streamfit.stream}>
        <p>{s.streamfit.text}</p>
        {s.streamfit.chosen ? (
          <div className="rgrid3 top">
            <div className="rcard green"><b>✅ Careers that match your stream</b><List items={s.streamfit.match.map((c) => `${c.name} (${c.score}%)`)} /></div>
            <div className="rcard amber"><b>↔ Cross-stream careers that are possible</b><List items={s.streamfit.cross.map((c) => `${c.name} (${c.score}%)`)} /></div>
            <div className="rcard rose"><b>🔧 Careers that need a bridge route</b>{s.streamfit.bridge.map((c) => <p key={c.name}><b>{c.name} ({c.score}%)</b><br /><span className="rsm">{c.route}</span></p>)}</div>
          </div>
        ) : (
          <div className="rgrid3 top">{s.streamfit.directions.map((d) => <div className="rcard" key={d.label}><b>{d.label} · {d.avg}%</b><List items={d.careers} /><p className="rsm">{d.why}</p><p className="rsm">{d.explore}</p></div>)}</div>
        )}
      </Sec>

      <Sec id="7" n="7" icon="📈" title="Career Fitment Score" sub="Interest 55% · skills 30% · work style 15%. A guide, not a guarantee.">
        <div className="tw"><table className="rtable"><thead><tr><th>Rank</th><th>Career</th><th>Match %</th><th>Interest %</th><th>Skills %</th><th>Stream fit</th></tr></thead>
          <tbody>{s.fitment.map((c) => <tr key={c.name}><td>{c.rank}</td><td><b>{c.name}</b></td>
            <td><div className="mbar"><div className="bk"><i style={{ width: c.score + '%', background: tone(c.score) }} /></div><b>{c.score}%</b></div></td>
            <td>{c.interest}%</td><td>{c.aptitude}%</td><td><span className={'fitpill ' + FIT_CLASS[c.fit_key]}>{c.fit}</span></td></tr>)}</tbody></table></div>
      </Sec>

      <Sec id="8" n="8" icon="⭐" title="Top 8 Career Recommendations" sub="Eight different fields, each career shown once, with the answers behind it">
        {['Best fit', 'Good alternative'].map((tier) => (
          <React.Fragment key={tier}>
            <h3 className="tier">{tier === 'Best fit' ? '⭐ Best-fit careers' : '👍 Good alternative careers'}</h3>
            <div className="rgrid-c">{s.recommended.filter((c) => c.tier === tier).map((c) => <Career key={c.id} c={c} i={s.recommended.indexOf(c)} />)}</div>
          </React.Fragment>))}
      </Sec>

      <Sec id="9" n="9" icon="🔭" title="Careers to Explore" sub="Real interest, one skill to build first">
        <div className="rgrid3">{s.explore.map((c) => <div className="rcard amber" key={c.name}><b>{c.name}</b><span className="spill">{c.score}%</span><p>{c.text}</p><span className="fitpill fit-o">{c.fit}</span></div>)}</div>
      </Sec>

      <Sec id="10" n="10" icon="🌱" title="Careers to Be Careful About" sub="Lower current interest, not a permanent no">
        <div className="rgrid3">{s.careful.map((c) => <div className="rcard rose" key={c.name}><b>{c.name}</b><span className="spill">{c.score}%</span><p>{c.text}</p><p className="rsm">{c.change}</p></div>)}</div>
      </Sec>

      <Sec id="11" n="11" icon="📚" title="Education and Subject Guidance" sub={'Based on your stream: ' + s.education.stream}>
        <dl className="edl"><dt>Useful subjects</dt><dd>{s.education.subjects}</dd><dt>Course options</dt><dd>{s.education.courses}</dd>
          <dt>Entrance exams</dt><dd>{s.education.exams}</dd><dt>Free or low-cost learning</dt><dd>{s.education.free}</dd><dt>Cross-stream options</dt><dd>{s.education.cross}</dd></dl>
        {s.education.told_us.length > 0 && <><h4>What you told us about your future path</h4><ul className="rl">{s.education.told_us.map((e, i) => <Quote key={i} e={e} />)}</ul></>}
        <div className="rgrid3">{s.education.fields.map((e) => <div className="rcard" key={e.cluster}><b>{e.cluster}</b><p><b>Subjects:</b> {e.subjects}</p><p>{e.note}</p><p className="rsm">{e.free}</p></div>)}</div>
      </Sec>

      <Sec id="12" n="12" icon="🗓" title="6-Month Action Plan">
        <h4>Skills to improve</h4><List items={s.plan.improve} />
        <div className="rtime">{s.plan.months.map((m, i) => <div key={m.when} className={'t' + i}><h5>{m.when}</h5><List items={m.tasks} /></div>)}</div>
        <div className="rgrid3">
          <div className="rcard"><b>🎓 One free course</b><p>{s.plan.course}</p></div>
          <div className="rcard"><b>🛠 One small project</b><p>{s.plan.project}</p></div>
          <div className="rcard"><b>🗣 One person to speak to</b><p>{s.plan.person}</p></div>
          <div className="rcard"><b>🌍 One real-world activity</b><p>{s.plan.activity}</p></div>
          <div className="rcard green"><b>🧪 Test before spending money</b><p>{s.plan.free_test}</p></div>
        </div>
      </Sec>

      <Sec id="13" n="13" icon="👨‍👩‍👧" title="Questions for Parents" sub="Respectful questions to discuss with parents or a counsellor">
        <div className="rgrid2">
          <div className="rcard"><ol className="rl">{s.parents.map(([k, q]) => <li key={k}><b>{k}:</b> {q}</li>)}</ol></div>
          <div className="rcard green"><b>Your top 3 immediate next steps</b><List ordered items={s.next_steps} /></div>
        </div>
        {s.pressure.length > 0 && <><h4>What you told us about family, money and worries</h4><ul className="rl">{s.pressure.map((e, i) => <Quote key={i} e={e} />)}</ul></>}
      </Sec>

      <Sec id="14" n="14" icon="💌" title="Final Message" sub="What this means for you">
        <div className="rgrid2">{s.means.map(([q, a]) => <div className="rcard" key={q}><b>{q}</b><p>{a}</p></div>)}</div>
        <p className="rfinal">{s.final}</p>
        <p className="rclose">{s.closing}</p>
      </Sec>

      <div className="rfoot no-print"><button className="btn b-out" onClick={onHome}>← Back to home</button><button className="btn b-pri" onClick={() => window.print()}>🖨 Save as PDF</button></div>
    </div>
  )
}
