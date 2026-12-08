import { useState } from 'react'
import { allModules, subjects } from '../data/subjects'
import { useProgress } from '../lib/progress'
import { PageHead, Bar } from '../components/ui'
import { ModuleRow } from '../components/rows'

export default function Modules() {
  const { state, toggle, isDone } = useProgress()
  const [filter, setFilter] = useState<'all' | string>('all')

  const visible = filter === 'all' ? allModules : allModules.filter((m) => m.subjectSlug === filter)
  const doneCount = allModules.filter((m) => state.modules[m.id]).length

  return (
    <div className="page">
      <PageHead
        kicker="Lecture notes"
        title={
          <>
            The module <em>index</em>.
          </>
        }
        lede="Ten modules in reading order. Each one carries full lecture notes, key terms and a private notes field that saves as you type."
        aside={
          <div className="head-facts">
            <div><span>Read</span><strong>{doneCount}/{allModules.length}</strong></div>
            <div><span>Minutes</span><strong>{allModules.reduce((n, m) => n + m.minutes, 0)}</strong></div>
            <div><span>Progress</span><strong>{Math.round((doneCount / allModules.length) * 100)}%</strong></div>
          </div>
        }
      />

      <div className="filter-bar">
        <div className="chips">
          <button className={`chip-btn ${filter === 'all' ? 'is-active' : ''}`} onClick={() => setFilter('all')}>
            All modules <span>{allModules.length}</span>
          </button>
          {subjects.map((s) => (
            <button
              key={s.slug}
              className={`chip-btn ${filter === s.slug ? 'is-active' : ''}`}
              onClick={() => setFilter(s.slug)}
            >
              {s.name} <span>{s.modules.length}</span>
            </button>
          ))}
        </div>
        <div className="filter-progress">
          <Bar value={(doneCount / allModules.length) * 100} />
        </div>
      </div>

      <div className="stack gap">
        {visible.map((m) => (
          <ModuleRow
            key={m.id}
            module={m}
            showSubject
            done={isDone('modules', m.id)}
            onToggle={() => toggle('modules', m.id)}
          />
        ))}
      </div>
    </div>
  )
}
