import { hackathons, roles } from '../data/careers'
import { useProgress } from '../lib/progress'
import { Badge, Btn, Card, PageHead, SectionHead } from '../components/ui'
import { AppIcon } from '../components/icons'

export default function Careers() {
  const { state, setRole } = useProgress()
  const role = roles.find((r) => r.id === state.role) ?? null
  const list = role ? hackathons.filter((h) => h.roles.includes(role.id)) : hackathons

  return (
    <div className="page">
      <PageHead
        kicker="Careers"
        title={
          <>
            Aim at something <em>specific</em>.
          </>
        }
        lede="Pick one target role. The module order, the recommended hackathons and the skills that matter all re-align around it — a general direction is easier to practise than four."
        aside={
          <div className="head-facts">
            <div><span>Roles</span><strong>{roles.length}</strong></div>
            <div><span>Open events</span><strong>{hackathons.length}</strong></div>
            <div><span>Selected</span><strong>{role ? role.name.split(' ')[0] : '—'}</strong></div>
          </div>
        }
      />

      <section className="section flush">
        <SectionHead index="01" title="Target career goal" meta="Saved on this device" />
        <div className="grid-4">
          {roles.map((r) => {
            const selected = r.id === state.role
            return (
              <button
                key={r.id}
                type="button"
                className={`role-option ${selected ? 'is-active' : ''}`}
                onClick={() => setRole(selected ? null : r.id)}
                aria-pressed={selected}
              >
                <span className="role-check">{selected ? <AppIcon name="check" width={11} height={11} /> : null}</span>
                <strong>{r.name}</strong>
                <p>{r.blurb}</p>
                <div className="chip-row">
                  {r.focus.slice(0, 3).map((f) => (
                    <span className="chip" key={f}>{f}</span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {role ? (
        <section className="section">
          <SectionHead index="02" title={`What ${role.name} work looks like`} meta="Focus & stack" />
          <Card className="role-detail">
            <div>
              <p className="kicker">Daily focus</p>
              <ul className="focus-list">
                {role.focus.map((f) => (
                  <li key={f}>
                    <span className="tick">◆</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="kicker">Stack to practise</p>
              <div className="chip-row">
                {role.stack.map((s) => (
                  <span className="chip chip-lg" key={s}>{s}</span>
                ))}
              </div>
              <Btn to="/skills" variant="outline" icon="arrow" className="mt">
                Open the matching roadmap
              </Btn>
            </div>
          </Card>
        </section>
      ) : null}

      <section className="section">
        <SectionHead
          index={role ? '03' : '02'}
          title={role ? `Hackathons for ${role.name}` : 'Open hackathons'}
          meta={`${list.length} aligned`}
        />
        <div className="stack gap">
          {list.map((h) => (
            <div className="event" key={h.id}>
              <div className="event-main">
                <div className="event-top">
                  <Badge tone={h.mode === 'Online' ? 'teal' : 'gold'}>{h.mode}</Badge>
                  <span className="mono muted small">{h.window}</span>
                </div>
                <h3 className="serif">{h.name}</h3>
                <p className="muted small">{h.host}</p>
                <div className="chip-row">
                  {h.tags.map((t) => (
                    <span className="chip" key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="event-side">
                <p className="kicker">Prize</p>
                <strong className="event-prize">{h.prize}</strong>
                {role ? (
                  <span className="event-match">
                    <AppIcon name="check" width={11} height={11} /> role aligned
                  </span>
                ) : (
                  <span className="mono muted small">pick a role to align</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="page-foot">
        <span className="muted small">
          Dates are indicative for planning — always confirm on the organiser’s page.
        </span>
      </div>
    </div>
  )
}
