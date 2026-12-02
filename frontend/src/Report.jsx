import React from 'react'

const COLORS = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#06B6D4', '#EF4444', '#3B82F6', '#84CC16', '#F97316', '#14B8A6', '#A855F7']
const tone = (p) => (p >= 70 ? '#10B981' : p >= 50 ? '#6366F1' : p >= 35 ? '#F59E0B' : '#94A3B8')

function Ring({ pct, size = 84, color, label }) {
  const r = size / 2 - 7, c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${pct}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth="9" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color || tone(pct)} strokeWidth="9" strokeLinecap="round"
        strokeDasharray={`${(pct / 100) * c} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontWeight="800" fontSize={size / 4.2} fill="#0F172A">{label ?? pct + '%'}</text>
    </svg>
  )
}

function Radar({ items }) {
  const n = items.length, R = 110, cx = 160, cy = 150
  const pt = (i, v) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v] }
  const poly = items.map((it, i) => pt(i, it.pct / 100).join(',')).join(' ')
  return (
    <svg viewBox="0 0 320 300" className="radar" role="img" aria-label="Aptitude radar chart">
      {[0.25, 0.5, 0.75, 1].map((g) => <polygon key={g} points={items.map((_, i) => pt(i, g).join(',')).join(' ')} fill="none" stroke="#E2E8F0" />)}
      {items.map((_, i) => <line key={i} x1={cx} y1={cy} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="#E2E8F0" />)}
      <polygon points={poly} fill="rgba(99,102,241,.25)" stroke="#6366F1" strokeWidth="2.5" />
      {items.map((it, i) => { const [x, y] = pt(i, it.pct / 100); return <circle key={i} cx={x} cy={y} r="4" fill="#6366F1" /> })}
      {items.map((it, i) => { const [x, y] = pt(i, 1.2); return <text key={i} x={x} y={y} fontSize="10.5" fontWeight="600" fill="#475569" textAnchor={x < cx - 8 ? 'end' : x > cx + 8 ? 'start' : 'middle'} dominantBaseline="central">{it.short}</text> })}
    </svg>
  )
}

const SHORT = { 'Logical thinking': 'Logic', Numbers: 'Numbers', 'Speaking & writing': 'Verbal', 'Creativity & visual sense': 'Creative', 'Technical & digital skill': 'Technical',
  'Understanding people': 'People', 'Organising & planning': 'Organising', 'Learning speed & memory': 'Learning', 'Staying calm & adapting': 'Calm', 'Attention to detail': 'Detail' }

const Sec = ({ id, n, title, sub, children }) => (
  <section className="rsec" id={'r' + id}>
    <div className="rsec-h"><span>{n}</span><div><h2>{title}</h2>{sub && <p>{sub}</p>}</div></div>
    {children}
  </section>
)
const List = ({ items, ordered }) => { const L = ordered ? 'ol' : 'ul'; return <L className="rl">{items.map((x, i) => <li key={i}>{x}</li>)}</L> }
const NAV = ['Snapshot', 'Strengths', 'Interests', 'Personality', 'Aptitude', 'Fitment', 'Careers', 'Explore', 'Careful', 'Education', 'Plan', 'Parents', 'Final']

export function Report({ rep, onRetake, onHome }) {
  const s = rep.sections, sn = s.snapshot
  const info = [['Class', sn.class], ['Location', sn.location], ['Stream', sn.stream], ['Marks', sn.marks]]
  return (
    <div className="report">
      <div className="rhero">
        <div className="rhero-top">
          <div>
            <small>CAREER GUIDANCE REPORT</small>
            <h1>{sn.name}</h1>
            <p>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · based on 100 answers</p>
          </div>
          <div className="no-print rhero-btns">
            <button className="btn rbtn" onClick={() => window.print()}>🖨 Print / Save PDF</button>
            <button className="btn rbtn" onClick={onRetake}>↻ Retake</button>
          </div>
        </div>
        <div className="rinfo">{info.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
        <div className="rpod">
          {sn.top_clusters.map((c, i) => (
            <div key={c.name} className={'pod p' + i}><span className="medal">{['🥇', '🥈', '🥉'][i]}</span>
              <Ring pct={c.pct} size={92} color="#fff" /><b>{c.name}</b><small>{['Strongest area', 'Second area', 'Third area'][i]}</small></div>))}
        </div>
      </div>

      <nav className="rnav no-print">{NAV.map((x, i) => <a key={x} href={'#r' + (i + 1)} onClick={(e) => { e.preventDefault(); document.getElementById('r' + (i + 1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{x}</a>)}</nav>

      <Sec id="1" n="1" title="Career Snapshot">
        <p className="rlead">{sn.summary}</p>
        <div className="rtiles">
          <div><small>Family expectations</small><b>{sn.family}</b></div>
          <div><small>Concerns</small><b>{sn.concerns}</b></div>
        </div>
        {sn.notes.map((n, i) => <p key={i} className="rnote">ℹ️ {n}</p>)}
      </Sec>

      <Sec id="2" n="2" title="Your Strengths" sub="What you naturally bring to any career">
        <div className="rgrid3">{s.strengths.map((x) => <div className="rtile" key={x.title}><Ring pct={x.pct} size={72} /><div><b>{x.title}</b><p>{x.text}</p></div></div>)}</div>
      </Sec>

      <Sec id="3" n="3" title="Your Interest Profile" sub="How strongly each career area attracted you">
        <div className="rbars">{s.interest.bars.map((b, i) => (
          <div key={b.label} className={'rb' + (i < 3 ? ' top' : '')}><span>{b.label}</span><div className="bk"><i style={{ width: b.pct + '%', background: i < 3 ? COLORS[i] : '#CBD5E1' }} /></div><b>{b.pct}%</b></div>))}</div>
        <h4>In your own answers</h4><List items={[...s.interest.likes, ...s.interest.orientation]} />
      </Sec>

      <Sec id="4" n="4" title="Your Personality Profile" sub="How you work, decide and handle people and pressure">
        <div className="rgrid2">{s.personality.map((p) => (
          <div className="rpers" key={p.label}><div className="rpers-h"><b>{p.label}</b><span>{p.pct >= 62 ? 'High' : p.pct <= 38 ? 'Low' : 'Balanced'}</span></div>
            <div className="slider"><i style={{ left: `calc(${p.pct}% - 7px)`, background: tone(p.pct) }} /></div><p>{p.text}</p></div>))}</div>
      </Sec>

      <Sec id="5" n="5" title="Your Aptitude Profile" sub="Based on how you rated yourself. Skills can be improved with practice.">
        <div className="rapt">
          <Radar items={s.aptitude.map((a) => ({ pct: a.pct, short: SHORT[a.label] || a.label }))} />
          <div className="rbars">{s.aptitude.map((a) => <div key={a.label} className="rb"><span>{a.label}</span><div className="bk"><i style={{ width: a.pct + '%', background: tone(a.pct) }} /></div><b>{a.pct}%</b></div>)}</div>
        </div>
      </Sec>

      <Sec id="6" n="6" title="Your Career Fitment Score" sub="Interest 55% · skills 30% · work style 15%. A guide, not a guarantee.">
        <div className="tw"><table className="rtable"><thead><tr><th>#</th><th>Career</th><th>Interest</th><th>Skills</th><th>Match</th></tr></thead>
          <tbody>{s.fitment.map((c, i) => <tr key={c.name}><td>{i + 1}</td><td><b>{c.name}</b></td><td>{c.interest}%</td><td>{c.aptitude}%</td>
            <td><div className="mbar"><div className="bk"><i style={{ width: c.score + '%', background: tone(c.score) }} /></div><b>{c.score}</b></div></td></tr>)}</tbody></table></div>
      </Sec>

      <Sec id="7" n="7" title="Top Recommended Career Paths" sub="8 careers worth exploring, in order of fit">
        {['Best fit', 'Good alternative'].map((tier) => (
          <React.Fragment key={tier}>
            <h3 className="tier">{tier === 'Best fit' ? '⭐ Best-fit careers' : '👍 Good alternatives'}</h3>
            <div className="rgrid2">{s.recommended.filter((c) => c.tier === tier).map((c) => (
              <article className="ccard" key={c.name}>
                <header><div><b>{c.name}</b><small>{c.cluster}</small></div><Ring pct={c.score} size={64} label={c.score} /></header>
                <p className="why">{c.why}</p>
                <dl>
                  <dt>Stream / subjects</dt><dd>{c.stream}</dd>
                  <dt>Main skills</dt><dd>{c.skills}</dd>
                  <dt>Education path</dt><dd>{c.path}</dd>
                  <dt>Work style</dt><dd>{c.style}</dd>
                  <dt>Growth in India</dt><dd>{c.growth}</dd>
                </dl>
              </article>))}</div>
          </React.Fragment>))}
      </Sec>

      <Sec id="8" n="8" title="Careers to Explore" sub="Real interest, one skill to build first">
        {s.explore.length ? <div className="rgrid2">{s.explore.map((c) => <div className="rcard amber" key={c.name}><b>{c.name}</b><span className="pill">{c.score}/100</span><p>{c.text}</p></div>)}</div>
          : <p>No careers in this group right now. Your top matches already line up with your skills.</p>}
      </Sec>

      <Sec id="9" n="9" title="Careers to Be Careful About" sub="Lower fit today, not impossible forever">
        <div className="rgrid2">{s.careful.map((c) => <div className="rcard rose" key={c.name}><b>{c.name}</b><span className="pill">{c.score}/100</span><p>{c.text}</p></div>)}</div>
      </Sec>

      <Sec id="10" n="10" title="Education and Subject Guidance">
        <div className="rgrid3">{s.education.items.map((e) => <div className="rcard" key={e.cluster}><b>{e.cluster}</b><p><b>Useful subjects:</b> {e.subjects}</p><p>{e.note}</p></div>)}</div>
        {s.education.notes.map((n, i) => <p key={i} className="rnote">ℹ️ {n}</p>)}
      </Sec>

      <Sec id="11" n="11" title="6-Month Action Plan">
        <h4>Skills to improve</h4><List items={s.plan.improve} />
        <div className="rtime">{s.plan.months.map((m, i) => <div key={m.when} className={'t' + i}><h5>{m.when}</h5><List items={m.tasks} /></div>)}</div>
        <div className="rgrid3">
          <div className="rcard"><b>🛠 One small project</b><p>{s.plan.project}</p></div>
          <div className="rcard"><b>🗣 People to speak to</b><List items={s.plan.people} /></div>
          <div className="rcard"><b>🧪 Test before committing</b><List items={s.plan.test} /></div>
        </div>
      </Sec>

      <Sec id="12" n="12" title="Questions to Discuss With Parents" sub="And your top 3 next steps">
        <div className="rgrid2">
          <div className="rcard"><b>Ask your parents or counsellor</b><List ordered items={s.parents} /></div>
          <div className="rcard green"><b>Your top 3 immediate next steps</b><List ordered items={s.next_steps} /></div>
        </div>
      </Sec>

      <Sec id="13" n="13" title="Final Message" sub="What this means for you">
        <div className="rgrid2">{s.means.map(([q, a]) => <div className="rcard" key={q}><b>{q}</b><p>{a}</p></div>)}</div>
        <p className="rfinal">{s.final}</p>
      </Sec>

      <div className="rfoot no-print"><button className="btn b-out" onClick={onHome}>← Back to home</button><button className="btn b-pri" onClick={() => window.print()}>🖨 Save as PDF</button></div>
    </div>
  )
}
