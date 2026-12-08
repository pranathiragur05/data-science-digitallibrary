import { challenges, tracks, upcoming } from '../data/skills'
import { useProgress } from '../lib/progress'
import { Badge, Bar, Card, PageHead, Ring, SectionHead } from '../components/ui'
import { AppIcon } from '../components/icons'

export default function Skills() {
  const { state, stats, toggle, reset } = useProgress()
  const totalItems = tracks.reduce((n, t) => n + t.items.length, 0)

  const resetAll = () => {
    if (window.confirm('Reset all progress, notes and selections saved on this device?')) reset()
  }

  return (
    <div className="page">
      <PageHead
        kicker="SkillLearn"
        title={
          <>
            Skills, built in <em>order</em>.
          </>
        }
        lede="Four languages, twelve challenges and three skills on the horizon. Tick an item when you can explain it without notes — that is the honest bar."
        aside={
          <Card className="head-card">
            <Ring value={stats.mastery} size={84} caption="overall mastery" />
            <dl className="head-card-facts">
              <div><dt>Streak</dt><dd>{stats.streak} days</dd></div>
              <div><dt>Challenges</dt><dd>{stats.challengesDone} / {challenges.length}</dd></div>
              <div><dt>Roadmap</dt><dd>{stats.roadmapDone} / {totalItems}</dd></div>
            </dl>
          </Card>
        }
      />

      <section className="section flush">
        <SectionHead index="01" title="Roadmaps" meta="Tick what you can defend" />
        <div className="grid-2">
          {tracks.map((track) => {
            const done = track.items.filter((i) => state.roadmap[i.id]).length
            const pct = Math.round((done / track.items.length) * 100)
            return (
              <Card className="track" key={track.id}>
                <div className="track-top">
                  <div>
                    <h3 className="serif">{track.name}</h3>
                    <p className="muted small">{track.blurb}</p>
                  </div>
                  <Badge tone={pct === 100 ? 'gold' : 'muted'}>{track.level}</Badge>
                </div>
                <div className="track-bar">
                  <Bar value={pct} />
                  <span className="mono muted small">{done}/{track.items.length}</span>
                </div>
                <div className="road">
                  {track.items.map((item) => {
                    const isOn = Boolean(state.roadmap[item.id])
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`road-item ${isOn ? 'is-on' : ''}`}
                        onClick={() => toggle('roadmap', item.id)}
                        aria-pressed={isOn}
                      >
                        <span className="road-box">
                          {isOn ? <AppIcon name="check" width={10} height={10} /> : null}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    )
                  })}
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="section">
        <SectionHead
          index="02"
          title="Challenges"
          meta={`${stats.challengesDone} of ${challenges.length} solved`}
        />
        <div className="grid-3">
          {challenges.map((c) => {
            const done = Boolean(state.challenges[c.id])
            return (
              <button
                key={c.id}
                type="button"
                className={`challenge ${done ? 'is-done' : ''}`}
                onClick={() => toggle('challenges', c.id)}
                aria-pressed={done}
              >
                <div className="challenge-top">
                  <Badge tone={c.level === 'Hard' ? 'gold' : 'muted'}>{c.level}</Badge>
                  <span className="mono muted small">{c.points} pts</span>
                </div>
                <strong>{c.title}</strong>
                <p>{c.prompt}</p>
                <span className="challenge-foot">
                  <span className="mono">{c.track}</span>
                  <span className="challenge-state">
                    {done ? (
                      <>
                        <AppIcon name="check" width={12} height={12} /> solved
                      </>
                    ) : (
                      'mark solved'
                    )}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="section">
        <SectionHead index="03" title="Next up" meta="Skills on the horizon" />
        <div className="grid-3">
          {upcoming.map((u) => (
            <Card className="upcoming" key={u.id}>
              <AppIcon name="spark" width={16} height={16} />
              <h3 className="serif">{u.name}</h3>
              <p className="muted small">{u.blurb}</p>
              <span className="mono muted small">queued</span>
            </Card>
          ))}
        </div>
      </section>

      <div className="page-foot">
        <span className="muted small">
          Progress is stored only in this browser. Clearing site data resets it.
        </span>
        <button className="text-link" type="button" onClick={resetAll}>
          <AppIcon name="reset" width={12} height={12} /> Reset all progress
        </button>
      </div>
    </div>
  )
}
