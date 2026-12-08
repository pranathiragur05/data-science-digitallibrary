import type { Subject } from '../data/types'
import type { ProgressState } from './progress'

export function subjectDone(subject: Subject, state: ProgressState) {
  const modules = subject.modules.filter((m) => state.modules[m.id]).length
  const labs = subject.labs.filter((l) => state.labs[l.id]).length
  return { modules, labs, total: subject.modules.length + subject.labs.length, done: modules + labs }
}

export function subjectProgress(subject: Subject, state: ProgressState) {
  const { done, total } = subjectDone(subject, state)
  return total === 0 ? 0 : Math.round((done / total) * 100)
}
