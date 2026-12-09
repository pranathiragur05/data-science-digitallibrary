import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { allModules, getModule } from '../data/subjects'
import { useProgress } from '../lib/progress'
import { downloadPdf, loadPdfImage, pdfFilename, type PdfBlock } from '../lib/pdf'
import { Badge, Btn, Card } from '../components/ui'
import { AppIcon } from '../components/icons'
import { NotFound } from '../components/NotFound'

export default function ModuleReader() {
  const { id } = useParams()
  const module = getModule(id ?? '')
  const { state, toggle, setNote } = useProgress()
  const [page, setPage] = useState(0)
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  const [building, setBuilding] = useState(false)

  const pages = useMemo(() => {
    if (!module) return []
    const sections = module.sections.map((s) => ({ kind: 'section' as const, ...s }))
    return [...sections, { kind: 'terms' as const, heading: 'Key terms', body: [] as string[] }]
  }, [module])

  const total = pages.length

  useEffect(() => {
    setPage(0)
    setDir('next')
  }, [id])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === 'TEXTAREA' || tag === 'INPUT') return
      if (event.key === 'ArrowRight') setPage((p) => Math.min(total - 1, p + 1))
      if (event.key === 'ArrowLeft') setPage((p) => Math.max(0, p - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [total])

  if (!module) return <NotFound what="module" />

  const index = allModules.findIndex((m) => m.id === module.id)
  const prev = allModules[index - 1]
  const next = allModules[index + 1]
  const done = Boolean(state.modules[module.id])
  const note = state.notes[module.id] ?? ''

  const go = (target: number, direction: 'next' | 'prev') => {
    const clamped = Math.max(0, Math.min(total - 1, target))
    if (clamped === page) return
    setDir(direction)
    setPage(clamped)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async () => {
    if (building) return
    setBuilding(true)
    try {
      const blocks: PdfBlock[] = []
      for (const section of module.sections) {
        const block: PdfBlock = { heading: section.heading, paragraphs: section.body }
        if (section.figures?.length) {
          block.figures = []
          for (const figure of section.figures) {
            const image = await loadPdfImage(figure.src, figure.caption)
            if (image) {
              block.figures.push({ after: figure.after ?? section.body.length, image })
            }
          }
        }
        blocks.push(block)
      }
      blocks.push({
        heading: 'Key terms',
        paragraphs: module.terms.map((t) => `${t.term}: ${t.def}`),
      })
      downloadPdf(
        pdfFilename(module.no, module.title),
        `Module ${String(module.no).padStart(2, '0')} - ${module.title}`,
        `${module.subjectName} - ${module.subjectCode}\n${module.summary}\nRagur Pranathi - 24102A030103`,
        blocks,
      )
    } finally {
      setBuilding(false)
    }
  }

  const current = pages[page]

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
          <button className="done-btn" onClick={save} disabled={building} type="button">
            <AppIcon name="download" width={13} height={13} />
            {building ? 'Preparing PDF…' : 'Download PDF'}
          </button>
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
          <p className="rail-label">Pages</p>
          <ol>
            {pages.map((s, i) => (
              <li key={s.heading}>
                <button
                  className={i === page ? 'is-active' : ''}
                  onClick={() => go(i, i > page ? 'next' : 'prev')}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s.heading}
                </button>
              </li>
            ))}
          </ol>
          <div className="toc-note">
            <strong>{module.terms.length} key terms</strong>
            <span>last page</span>
          </div>
        </aside>

        <article className="reader-body">
          <div className="book">
            <div className={`page-sheet flip-${dir}`} key={page}>
              {current.kind === 'section' ? (
                <section className="reader-section">
                  <h2 className="serif">
                    <span className="section-num">{String(page + 1).padStart(2, '0')}</span>
                    {current.heading}
                  </h2>
                  {current.body.map((p, j) => {
                    const here =
                      current.figures?.filter((f) => (f.after ?? current.body.length) === j + 1) ?? []
                    return (
                      <Fragment key={j}>
                        <p>{p}</p>
                        {here.map((f) => (
                          <figure className="reader-figure" key={f.src}>
                            <img src={f.src} alt={f.caption} loading="lazy" />
                            <figcaption>{f.caption}</figcaption>
                          </figure>
                        ))}
                      </Fragment>
                    )
                  })}
                </section>
              ) : (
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
              )}
              <div className="page-foot">
                <span className="mono muted small">
                  {module.subjectCode} <span className="dot">·</span> {module.title}
                </span>
                <span className="mono muted small">
                  {page + 1} / {total}
                </span>
              </div>
            </div>
          </div>

          <div className="page-controls">
            <button className="page-btn" onClick={() => go(page - 1, 'prev')} disabled={page === 0} type="button">
              <AppIcon name="arrow" width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
              Previous page
            </button>
            <span className="page-count mono">
              Page {String(page + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}
            </span>
            <button
              className="page-btn is-next"
              onClick={() => go(page + 1, 'next')}
              disabled={page === total - 1}
              type="button"
            >
              Next page
              <AppIcon name="arrow" width={13} height={13} />
            </button>
          </div>

          {page === total - 1 ? (
            <nav className="reader-nav">
              {prev ? (
                <Link to={`/modules/${prev.id}`} className="reader-nav-link">
                  <span>Previous module</span>
                  <strong>{prev.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link to={`/modules/${next.id}`} className="reader-nav-link is-next">
                  <span>Next module</span>
                  <strong>{next.title}</strong>
                </Link>
              ) : (
                <Btn to="/labs" variant="outline" icon="arrow">On to the labs</Btn>
              )}
            </nav>
          ) : null}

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
        </article>
      </div>
    </div>
  )
}
