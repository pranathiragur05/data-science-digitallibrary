import { Link } from 'react-router-dom'
import type { Lab, Module, Subject } from '../data/types'
import { AppIcon } from './icons'
import { Badge, Bar } from './ui'

const pad = (n: number) => String(n).padStart(2, '0')

export function DoneToggle({
  done,
  onToggle,
  label,
}: {
  done: boolean
  onToggle: () => void
  label: string
}) {
  return (
    <button
      type="button"
      className={`done ${done ? 'is-on' : ''}`}
      aria-pressed={done}
      aria-label={label}
      title={done ? 'Completed — click to undo' : 'Mark as completed'}
      onClick={onToggle}
    >
      <AppIcon name="check" width={12} height={12} />
    </button>
  )
}

export function ModuleRow({
  module,
  done,
  onToggle,
  compact,
  showSubject,
}: {
  module: Module & { subjectName?: string }
  done: boolean
  onToggle: () => void
  compact?: boolean
  showSubject?: boolean
}) {
  return (
    <div className={`row ${done ? 'is-done' : ''}`}>
      <Link to={`/modules/${module.id}`} className="row-link">
        <span className="row-no">{pad(module.no)}</span>
        <span className="row-main">
          <strong>{module.title}</strong>
          {compact ? null : <small>{module.summary}</small>}
        </span>
        <span className="row-side">
          {showSubject && module.subjectName ? <em>{module.subjectName}</em> : null}
          <span className="row-meta">{module.minutes} min</span>
        </span>
      </Link>
      <DoneToggle done={done} onToggle={onToggle} label={`Mark module ${module.no} complete`} />
    </div>
  )
}

export function LabRow({
  lab,
  done,
  onToggle,
  showSubject,
}: {
  lab: Lab & { subjectName?: string }
  done: boolean
  onToggle: () => void
  showSubject?: boolean
}) {
  return (
    <div className={`row ${done ? 'is-done' : ''}`}>
      <Link to={`/labs/${lab.id}`} className="row-link">
        <span className="row-no">{pad(lab.no)}</span>
        <span className="row-main">
          <strong>{lab.title}</strong>
          <small>{lab.aim}</small>
        </span>
        <span className="row-side">
          {showSubject && lab.subjectName ? <em>{lab.subjectName}</em> : null}
          <span className="row-meta">{lab.est}</span>
        </span>
      </Link>
      <DoneToggle done={done} onToggle={onToggle} label={`Mark lab ${lab.no} complete`} />
    </div>
  )
}

export function SubjectPlate({ subject, progress }: { subject: Subject; progress: number }) {
  const tone = subject.accent === 'gold' ? 'gold' : 'teal'
  return (
    <Link to={`/subjects/${subject.slug}`} className={`plate plate-${subject.accent}`}>
      <div className="plate-top">
        <span className="plate-code">{subject.code}</span>
        <Badge tone={tone}>{subject.short}</Badge>
      </div>
      <h3 className="serif plate-title">{subject.name}</h3>
      <p className="plate-tagline">{subject.tagline}</p>
      <div className="plate-stats">
        <span><strong>{subject.modules.length}</strong> modules</span>
        <span><strong>{subject.labs.length}</strong> labs</span>
        <span><strong>{progress}%</strong> complete</span>
      </div>
      <Bar value={progress} tone={tone} />
      <span className="plate-cta">
        Open subject <AppIcon name="arrow" width={14} height={14} />
      </span>
    </Link>
  )
}
