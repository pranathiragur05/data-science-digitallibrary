import { subjects } from '../data/subjects'
import { subjectProgress } from '../lib/derive'
import { useProgress } from '../lib/progress'
import { PageHead, Badge } from '../components/ui'
import { SubjectPlate } from '../components/rows'

export default function Subjects() {
  const { state } = useProgress()
  const totalModules = subjects.reduce((n, s) => n + s.modules.length, 0)
  const totalLabs = subjects.reduce((n, s) => n + s.labs.length, 0)

  return (
    <div className="page">
      <PageHead
        kicker="Collection"
        title={
          <>
            Two courses, <em>one</em> desk.
          </>
        }
        lede={`${totalModules} modules and ${totalLabs} lab experiments. Each subject keeps its own progress, faculty record and lab directory.`}
        aside={
          <div className="head-facts">
            <div><span>Subjects</span><strong>{subjects.length}</strong></div>
            <div><span>Modules</span><strong>{totalModules}</strong></div>
            <div><span>Labs</span><strong>{totalLabs}</strong></div>
          </div>
        }
      />

      <div className="grid-2">
        {subjects.map((s) => (
          <SubjectPlate key={s.slug} subject={s} progress={subjectProgress(s, state)} />
        ))}
      </div>

      <section className="section">
        <div className="section-head">
          <div className="section-title">
            <span className="section-index">01</span>
            <h2>Inside each subject</h2>
          </div>
        </div>
        <div className="grid-2">
          {subjects.map((s) => (
            <div className="outline-list" key={s.slug}>
              <div className="outline-head">
                <span className="mono">{s.code}</span>
                <Badge tone={s.accent === 'gold' ? 'gold' : 'teal'}>{s.short}</Badge>
              </div>
              <p className="muted">{s.blurb}</p>
              <ul>
                {s.modules.map((m) => (
                  <li key={m.id}>
                    <span>{String(m.no).padStart(2, '0')}</span>
                    {m.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
