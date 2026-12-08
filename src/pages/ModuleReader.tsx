import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { allModules, getModule } from '../data/subjects'
import { useProgress } from '../lib/progress'
import { Badge, Btn, Card } from '../components/ui'
import { AppIcon } from '../components/icons'
import { NotFound } from '../components/NotFound'

export default function ModuleReader() {
  const { id } = useParams()
  const module = getModule(id ?? '')
  const { state, toggle, setNote } = useProgress()
  const [active, setActive] = useState(0)
  const sectionRefs = useRef<(HTMLElement | null)[]>([])

  if (!module) return <NotFound what="module" />

  const index = allModules.findIndex((m) => m.id === module.id)
  const prev = allModules[index - 1]
  const next = allModules[index + 1]
  const done = Boolean(state.modules[module.id])
  const note = state.notes[module.id] ?? ''

  const jump = (i: number) => {
    setActive(i)
    sectionRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page reader">
      <div className="reader-head">
        <Link to="/modules" className="back-link">
          <AppIcon name="arrow" width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
          Module index
        </Link>
        <p className="kicker">
          Module {String(module.no).padStart(2, '0')} <span className="dot">·</span> {module.subjectName}
        </p>
        <h1 className="display">{module.title}</h1>
        <p className="lede">{module.summary}</p>
        <div className="reader-meta">
          <Badge tone={module.accent === 'gold' ? 'gold' : 'teal'}>{module.subjectName}</Badge>
          <span className="mono muted small">{module.minutes} min read</span>
          <div className="chip-row">
            {module.topics.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
          <button
            className={`done-btn ${done ? 'is-on' : ''}`}
            onClick={() => toggle('modules', module.id)}
            type="button"
          >
            <AppIcon name="check" width={13} height={13} />
            {done ? 'Completed' : 'Mark complete'}
          </button>
        </div>
      </div>

      <div className="reader-grid">
        <aside className="reader-toc">
          <p className="rail-label">In this module</p>
          <ol>
            {module.sections.map((s, i) => (
              <li key={s.heading}>
                <button className={i === active ? 'is-active' : ''} onClick={() => jump(i)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s.heading}
                </button>
              </li>
            ))}
          </ol>
          <div className="toc-note">
            <strong>{module.terms.length} key terms</strong>
            <span>collected at the end</span>
          </div>
        </aside>

        <article className="reader-body">
          {module.sections.map((section, i) => (
            <section
              key={section.heading}
              className="reader-section"
              ref={(el) => {
                sectionRefs.current[i] = el
              }}
            >
              <h2 className="serif">
                <span className="section-num">{String(i + 1).padStart(2, '0')}</span>
                {section.heading}
              </h2>
              {section.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </section>
          ))}

          <section className="reader-section">
            <h2 className="serif">
              <span className="section-num">★</span>
              Key terms
            </h2>
            <div className="terms">
              {module.terms.map((t) => (
                <div className="term" key={t.term}>
                  <dt>{t.term}</dt>
                  <dd>{t.def}</dd>
                </div>
              ))}
            </div>
          </section>

          <Card className="notes">
            <div className="notes-head">
              <div>
                <p className="kicker">Your notes</p>
                <p className="muted small">
                  Private to this browser. Saves automatically while you type.
                </p>
              </div>
              <span className="mono muted small">{note.length} chars</span>
            </div>
            <textarea
              className="notes-input"
              value={note}
              onChange={(e) => setNote(module.id, e.target.value)}
              placeholder={`What did ${module.title} change about how you read data?`}
              rows={5}
            />
          </Card>

          <nav className="reader-nav">
            {prev ? (
              <Link to={`/modules/${prev.id}`} className="reader-nav-link">
                <span>Previous</span>
                <strong>{prev.title}</strong>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/modules/${next.id}`} className="reader-nav-link is-next">
                <span>Next</span>
                <strong>{next.title}</strong>
              </Link>
            ) : (
              <Btn to="/labs" variant="outline" icon="arrow">On to the labs</Btn>
            )}
          </nav>
        </article>
      </div>
    </div>
  )
}
