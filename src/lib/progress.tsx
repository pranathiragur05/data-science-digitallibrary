import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { allLabs, allModules } from '../data/subjects'
import { challenges } from '../data/skills'

const STORAGE_KEY = 'aurum.progress.v2'

export type ProgressState = {
  modules: Record<string, boolean>
  labs: Record<string, boolean>
  challenges: Record<string, boolean>
  roadmap: Record<string, boolean>
  notes: Record<string, string>
  role: string | null
  streak: number
  lastActive: string
}

export type Kind = 'modules' | 'labs' | 'challenges' | 'roadmap'

const empty: ProgressState = {
  modules: {},
  labs: {},
  challenges: {},
  roadmap: {},
  notes: {},
  role: null,
  streak: 0,
  lastActive: '',
}

const todayKey = () => new Date().toISOString().slice(0, 10)

function bumpStreak(state: ProgressState): ProgressState {
  const today = todayKey()
  if (state.lastActive === today) return { ...state, streak: state.streak || 1 }
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const next = state.lastActive === yesterday.toISOString().slice(0, 10) ? state.streak + 1 : 1
  return { ...state, streak: next, lastActive: today }
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return bumpStreak(empty)
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return bumpStreak({
      ...empty,
      ...parsed,
      modules: parsed.modules ?? {},
      labs: parsed.labs ?? {},
      challenges: parsed.challenges ?? {},
      roadmap: parsed.roadmap ?? {},
      notes: parsed.notes ?? {},
    })
  } catch {
    return bumpStreak(empty)
  }
}

export type Stats = {
  modulesDone: number
  labsDone: number
  challengesDone: number
  roadmapDone: number
  mastery: number
  streak: number
}

type Ctx = {
  state: ProgressState
  stats: Stats
  toggle: (kind: Kind, id: string) => void
  isDone: (kind: Kind, id: string) => boolean
  setNote: (id: string, value: string) => void
  setRole: (role: string | null) => void
  reset: () => void
}

const ProgressContext = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage may be unavailable (private mode) — progress stays in memory */
    }
  }, [state])

  const toggle = useCallback((kind: Kind, id: string) => {
    setState((prev) => {
      const next = { ...prev, [kind]: { ...prev[kind], [id]: !prev[kind][id] } }
      const today = todayKey()
      return { ...next, lastActive: today, streak: prev.streak || 1 }
    })
  }, [])

  const setNote = useCallback((id: string, value: string) => {
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [id]: value } }))
  }, [])

  const setRole = useCallback((role: string | null) => {
    setState((prev) => ({ ...prev, role }))
  }, [])

  const reset = useCallback(() => {
    setState({ ...empty, streak: 1, lastActive: todayKey() })
  }, [])

  const stats: Stats = useMemo(() => {
    const modulesDone = allModules.filter((m) => state.modules[m.id]).length
    const labsDone = allLabs.filter((l) => state.labs[l.id]).length
    const challengesDone = challenges.filter((c) => state.challenges[c.id]).length
    const roadmapDone = Object.values(state.roadmap).filter(Boolean).length
    const total = allModules.length + allLabs.length + challenges.length
    const mastery = total === 0 ? 0 : Math.round(((modulesDone + labsDone + challengesDone) / total) * 100)
    return { modulesDone, labsDone, challengesDone, roadmapDone, mastery, streak: state.streak || 1 }
  }, [state])

  const isDone = useCallback(
    (kind: Kind, id: string) => Boolean(state[kind][id]),
    [state],
  )

  return (
    <ProgressContext.Provider value={{ state, stats, toggle, isDone, setNote, setRole, reset }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
