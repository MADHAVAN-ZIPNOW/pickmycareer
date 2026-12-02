import React from 'react'

const Bar = ({ label, pct, note }) => (
  <div className="rbar"><div><b>{label}</b><span>{pct}%{note ? ' · ' + note : ''}</span></div><div className="bk"><i style={{ width: pct + '%' }} /></div></div>
)
const H = ({ n, children }) => <h3 className="rh"><span>{n}</span>{children}</h3>
const List = ({ items }) => <ul className="rl">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>

export function Report({ rep }) {
  const s = rep.sections, sn = s.snapshot
  return (
    <div className="report">
      <div className="rtop"><h2>🎉 Your Career Guidance Report</h2>
        <button className="btn b-out no-print" style={{ minHeight: 42 }} onClick={() => window.print()}>🖨 Print / Save as PDF</button></div>

      <H n="1">Career Snapshot</H>
      <div className="rgrid">{[['Name', sn.name], ['Class', sn.class], ['Location', sn.location], ['Stream', sn.stream], ['Marks', sn.marks], ['Family expectations', sn.family], ['Concerns', sn.concerns]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
      <p>{sn.summary}</p>
      <div className="chips">{sn.top_clusters.map((c, i) => <span key={c.name}>{['🥇', '🥈', '🥉'][i]} {c.name} · {c.pct}%</span>)}</div>
      {sn.notes.map((n, i) => <p key={i} className="rnote">ℹ {n}</p>)}

      <H n="2">Your Strengths</H>
      {s.strengths.map((x) => <div className="rcard" key={x.title}><b>{x.title} · {x.pct}%</b><p>{x.text}</p></div>)}

      <H n="3">Your Interest Profile</H>
      {s.interest.bars.map((b) => <Bar key={b.label} label={b.label} pct={b.pct} />)}
      <p><b>What you told us:</b></p><List items={[...s.interest.likes, ...s.interest.orientation]} />

      <H n="4">Your Personality Profile</H>
      {s.personality.map((p) => <div key={p.label}><Bar label={p.label} pct={p.pct} /><p className="rsm">{p.text}</p></div>)}

      <H n="5">Your Aptitude Profile</H>
      <p className="rsm">These are based on how you rated yourself. They show where you feel confident today and can be improved with practice.</p>
      {s.aptitude.map((a) => <div key={a.label}><Bar label={a.label} pct={a.pct} note={a.band} /><p className="rsm">{a.text}</p></div>)}

      <H n="6">Your Career Fitment Score</H>
      <div className="tw"><table><thead><tr><th>Career</th><th>Interest</th><th>Skill fit</th><th>Match</th></tr></thead>
        <tbody>{s.fitment.map((c) => <tr key={c.name}><td>{c.name}</td><td>{c.interest}%</td><td>{c.aptitude}%</td><td><b>{c.score}/100</b></td></tr>)}</tbody></table></div>
      <p className="rsm">The match score is a guide, not a guarantee. It combines your interest (55%), skills (30%) and work style (15%).</p>

      <H n="7">Top Recommended Career Paths</H>
      {['Best fit', 'Good alternative'].map((tier) => (<React.Fragment key={tier}>
        <h4>{tier === 'Best fit' ? '⭐ Best-fit careers' : '👍 Good alternative careers'}</h4>
        {s.recommended.filter((c) => c.tier === tier).map((c) => (
          <details className="rcard" key={c.name}><summary><b>{c.name}</b> <span className="sc">{c.score}/100</span></summary>
            <p><b>Why it suits you:</b> {c.why}</p>
            <p><b>Stream / subjects:</b> {c.stream}</p><p><b>Main skills:</b> {c.skills}</p>
            <p><b>Education path:</b> {c.path}</p><p><b>Work style:</b> {c.style}</p><p><b>Growth in India:</b> {c.growth}</p></details>))}
      </React.Fragment>))}

      <H n="8">Careers to Explore</H>
      <p className="rsm">Careers you may enjoy, if you build one specific skill.</p>
      {s.explore.length ? s.explore.map((c) => <div className="rcard" key={c.name}><b>{c.name} · {c.score}/100</b><p>{c.text}</p></div>) : <p>No careers in this group right now. Your top matches already line up with your skills.</p>}

      <H n="9">Careers to Be Careful About</H>
      {s.careful.map((c) => <div className="rcard" key={c.name}><b>{c.name} · {c.score}/100</b><p>{c.text}</p></div>)}

      <H n="10">Education and Subject Guidance</H>
      {s.education.items.map((e) => <div className="rcard" key={e.cluster}><b>{e.cluster}</b><p><b>Useful subjects:</b> {e.subjects}</p><p>{e.note}</p></div>)}
      {s.education.notes.map((n, i) => <p key={i} className="rnote">ℹ {n}</p>)}

      <H n="11">6-Month Action Plan</H>
      <h4>Skills to improve</h4><List items={s.plan.improve} />
      {s.plan.months.map((m) => <div className="rcard" key={m.when}><b>{m.when}</b><List items={m.tasks} /></div>)}
      <h4>One small project</h4><p>{s.plan.project}</p>
      <h4>People to speak to</h4><List items={s.plan.people} />
      <h4>How to test the career before committing</h4><List items={s.plan.test} />

      <H n="12">Questions to Discuss With Parents</H>
      <List items={s.parents} />
      <h4>Your top 3 immediate next steps</h4><ol className="rl">{s.next_steps.map((x, i) => <li key={i}>{x}</li>)}</ol>

      <H n="13">Final Message</H>
      <h4>What this means for you</h4>
      {s.means.map(([q, a]) => <div className="rcard" key={q}><b>{q}</b><p>{a}</p></div>)}
      <p className="rfinal">{s.final}</p>
    </div>
  )
}
