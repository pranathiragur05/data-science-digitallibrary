import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSubject } from '../data/subjects'
import { subjectDone } from '../lib/derive'
import { useProgress } from '../lib/progress'
import { Badge, Btn, Card, MetaRow, PageHead, Ring } from '../components/ui'
import { LabRow, ModuleRow } from '../components/rows'
import { NotFound } from '../components/NotFound'

export default function SubjectDetail() {
  const { slug } = useParams()
  const subject = getSubject(slug ?? '')
  const { state, toggle, isDone } = useProgress()
  const [tab, setTab] = useState<'modules' | 'labs'>('modules')

  if (!subject) return <NotFound what="subject" />

  const progress = subjectDone(subject, state)
  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0
  const tone = subject.accent === 'gold' ? 'gold' : 'teal'

  return (
    <div className="page">
      <PageHead
        kicker={`${subject.code} · ${subject.short}`}
        title={subject.name}
        lede={subject.blurb}
        aside={
          <Card className="head-card">
            <Ring value={pct} size={84} caption="subject complete" />
            <dl className="head-card-facts">
              <div><dt>Modules read</dt><dd>{progress.modules} / {subject.modules.length}</dd></div>
              <div><dt>Labs done</dt><dd>{progress.labs} / {subject.labs.length}</dd></div>
              <div><dt>Faculty</dt><dd>{subject.faculty}</dd></div>
            </dl>
          </Card>
        }
      />

      <div className="subject-bar">
        <div className="tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === 'modules'}
            className={`tab ${tab === 'modules' ? 'is-active' : ''}`}
            onClick={() => setTab('modules')}
          >
            Modules <span>{subject.modules.length}</span>
          </button>
          <button
            role="tab"
            aria-selected={tab === 'labs'}
            className={`tab ${tab === 'labs' ? 'is-active' : ''}`}
            onClick={() => setTab('labs')}
          >
            Lab experiments <span>{subject.labs.length}</span>
          </button>
        </div>
        <div className="subject-bar-right">
          <Badge tone={tone}>{subject.tagline}</Badge>
          <Btn to="/playground" variant="quiet" size="sm" icon="arrow">Run Python</Btn>
        </div>
      </div>

      {tab === 'modules' ? (
        <div className="stack gap">
          {subject.modules.map((m) => (
            <ModuleRow
              key={m.id}
              module={m}
              done={isDone('modules', m.id)}
              onToggle={() => toggle('modules', m.id)}
            />
          ))}
        </div>
      ) : (
        <div className="stack gap">
          {subject.labs.map((l) => (
            <LabRow
              key={l.id}
              lab={l}
              done={isDone('labs', l.id)}
              onToggle={() => toggle('labs', l.id)}
            />
          ))}
        </div>
      )}

      <section className="section">
        <div className="section-head">
          <div className="section-title">
            <span className="section-index">01</span>
            <h2>Course record</h2>
          </div>
        </div>
        <MetaRow
          items={[
            ['Subject code', subject.code],
            ['Programme', 'B.Tech (Data Science)'],
            ['Faculty', `${subject.faculty} · Assistant Professor`],
            ['Modules', `${subject.modules.length}`],
            ['Lab experiments', `${subject.labs.length}`],
            ['Assessment', 'Continuous internal + end semester'],
          ]}
        />
      </section>
    </div>
  )
}
