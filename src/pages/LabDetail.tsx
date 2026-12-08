import { Link, useNavigate, useParams } from 'react-router-dom'
import { allLabs, getLab } from '../data/subjects'
import { useProgress } from '../lib/progress'
import { Badge, CodeBlock } from '../components/ui'
import { AppIcon } from '../components/icons'
import { NotFound } from '../components/NotFound'

export default function LabDetail() {
  const { id } = useParams()
  const lab = getLab(id ?? '')
  const { state, toggle } = useProgress()
  const navigate = useNavigate()

  if (!lab) return <NotFound what="experiment" />

  const index = allLabs.findIndex((l) => l.id === lab.id)
  const prev = allLabs[index - 1]
  const next = allLabs[index + 1]
  const done = Boolean(state.labs[lab.id])

  const openInPlayground = (code: string) => {
    navigate('/playground', { state: { code } })
  }

  return (
    <div className="page">
      <div className="reader-head">
        <Link to="/labs" className="back-link">
          <AppIcon name="arrow" width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
          Lab directory
        </Link>
        <p className="kicker">
          Lab {String(lab.no).padStart(2, '0')} <span className="dot">·</span> {lab.subjectName}
        </p>
        <h1 className="display">{lab.title}</h1>
        <p className="lede">{lab.aim}</p>
        <div className="reader-meta">
          <Badge tone={lab.accent === 'gold' ? 'gold' : 'teal'}>{lab.subjectName}</Badge>
          <span className="mono muted small">{lab.est}</span>
          <span className="mono muted small">{lab.parts.length} parts</span>
          <div className="chip-row">
            {lab.tags.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
          <button
            className={`done-btn ${done ? 'is-on' : ''}`}
            onClick={() => toggle('labs', lab.id)}
            type="button"
          >
            <AppIcon name="check" width={13} height={13} />
            {done ? 'Completed' : 'Mark complete'}
          </button>
        </div>
      </div>

      <div className="lab-body">
        {lab.parts.map((part, i) => (
          <section className="lab-part" key={part.title}>
            <div className="lab-part-head">
              <span className="section-index">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="serif">{part.title}</h2>
            </div>

            <CodeBlock
              code={part.code}
              lang={lab.lang}
              filename={
                lab.lang === 'python'
                  ? 'lab.py'
                  : lab.lang === 'dockerfile'
                    ? 'Dockerfile'
                    : lab.lang === 'yaml'
                      ? 'manifest.yaml'
                      : 'terminal'
              }
              actions={
                lab.lang === 'python' ? (
                  <button className="code-btn is-run" type="button" onClick={() => openInPlayground(part.code)}>
                    <AppIcon name="play" width={11} height={11} />
                    Run in playground
                  </button>
                ) : null
              }
            />

            <div className="output">
              <div className="output-top">
                <span>Expected output</span>
                <span className="mono">
                  {lab.lang === 'python' ? 'stdout' : 'result'}
                </span>
              </div>
              <pre>{part.output}</pre>
            </div>
          </section>
        ))}
      </div>

      <nav className="reader-nav">
        {prev ? (
          <Link to={`/labs/${prev.id}`} className="reader-nav-link">
            <span>Previous</span>
            <strong>{prev.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/labs/${next.id}`} className="reader-nav-link is-next">
            <span>Next</span>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <Link to="/playground" className="reader-nav-link is-next">
            <span>Finished the directory</span>
            <strong>Open the Python playground</strong>
          </Link>
        )}
      </nav>
    </div>
  )
}
