import { useState } from 'react'
import { allLabs, subjects } from '../data/subjects'
import { useProgress } from '../lib/progress'
import { Bar, PageHead } from '../components/ui'
import { LabRow } from '../components/rows'

export default function Labs() {
  const { state, toggle, isDone } = useProgress()
  const [filter, setFilter] = useState<'all' | string>('all')

  const visible = filter === 'all' ? allLabs : allLabs.filter((l) => l.subjectSlug === filter)
  const doneCount = allLabs.filter((l) => state.labs[l.id]).length
  const parts = allLabs.reduce((n, l) => n + l.parts.length, 0)

  return (
    <div className="page">
      <PageHead
        kicker="Practical work"
        title={
          <>
            The lab <em>directory</em>.
          </>
        }
        lede="Every experiment opens with its aim, the exact script and the expected output. Python labs can be sent straight to the in-browser runtime."
        aside={
          <div className="head-facts">
            <div><span>Experiments</span><strong>{allLabs.length}</strong></div>
            <div><span>Parts</span><strong>{parts}</strong></div>
            <div><span>Completed</span><strong>{doneCount}/{allLabs.length}</strong></div>
          </div>
        }
      />

      <div className="filter-bar">
        <div className="chips">
          <button className={`chip-btn ${filter === 'all' ? 'is-active' : ''}`} onClick={() => setFilter('all')}>
            All labs <span>{allLabs.length}</span>
          </button>
          {subjects.map((s) => (
            <button
              key={s.slug}
              className={`chip-btn ${filter === s.slug ? 'is-active' : ''}`}
              onClick={() => setFilter(s.slug)}
            >
              {s.name} <span>{s.labs.length}</span>
            </button>
          ))}
        </div>
        <div className="filter-progress">
          <Bar value={(doneCount / allLabs.length) * 100} />
        </div>
      </div>

      <div className="stack gap">
        {visible.map((l) => (
          <LabRow
            key={l.id}
            lab={l}
            showSubject
            done={isDone('labs', l.id)}
            onToggle={() => toggle('labs', l.id)}
          />
        ))}
      </div>
    </div>
  )
}
