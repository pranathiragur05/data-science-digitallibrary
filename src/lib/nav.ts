import { allLabs, allModules, subjects } from '../data/subjects'
import { roles } from '../data/careers'

export type NavLink = { to: string; label: string; icon: string }
export type NavGroup = { label: string; links: NavLink[] }

export const navGroups: NavGroup[] = [
  {
    label: 'Library',
    links: [
      { to: '/', label: 'Home', icon: 'home' },
      { to: '/subjects', label: 'Subjects', icon: 'layers' },
      { to: '/modules', label: 'Modules', icon: 'book' },
      { to: '/labs', label: 'Lab directory', icon: 'flask' },
    ],
  },
  {
    label: 'Practice',
    links: [
      { to: '/playground', label: 'Python playground', icon: 'terminal' },
      { to: '/skills', label: 'Skills & challenges', icon: 'compass' },
      { to: '/careers', label: 'Careers', icon: 'briefcase' },
    ],
  },
  {
    label: 'You',
    links: [
      { to: '/id-card', label: 'ID card', icon: 'card' },
      { to: '/about', label: 'About', icon: 'info' },
    ],
  },
]

export type SearchItem = {
  id: string
  title: string
  subtitle: string
  to: string
  group: 'Pages' | 'Modules' | 'Labs' | 'Subjects'
  keywords: string
}

const pageItems: SearchItem[] = navGroups.flatMap((g) =>
  g.links.map((l) => ({
    id: `page-${l.to}`,
    title: l.label,
    subtitle: g.label,
    to: l.to,
    group: 'Pages' as const,
    keywords: `${l.label} ${g.label} page`,
  })),
)

const subjectItems: SearchItem[] = subjects.map((s) => ({
  id: `subject-${s.slug}`,
  title: s.name,
  subtitle: `${s.code} · ${s.modules.length} modules · ${s.labs.length} labs`,
  to: `/subjects/${s.slug}`,
  group: 'Subjects',
  keywords: `${s.name} ${s.code} ${s.tagline} ${s.blurb}`,
}))

const moduleItems: SearchItem[] = allModules.map((m) => ({
  id: `module-${m.id}`,
  title: `M${m.no} · ${m.title}`,
  subtitle: `${m.subjectName} · ${m.minutes} min`,
  to: `/modules/${m.id}`,
  group: 'Modules',
  keywords: `${m.title} ${m.summary} ${m.topics.join(' ')} ${m.subjectName} module ${m.no}`,
}))

const labItems: SearchItem[] = allLabs.map((l) => ({
  id: `lab-${l.id}`,
  title: `Lab ${l.no} · ${l.title}`,
  subtitle: `${l.subjectName} · ${l.tags.join(', ')}`,
  to: `/labs/${l.id}`,
  group: 'Labs',
  keywords: `${l.title} ${l.aim} ${l.tags.join(' ')} ${l.subjectName} experiment lab ${l.no}`,
}))

const roleItems: SearchItem[] = roles.map((r) => ({
  id: `role-${r.id}`,
  title: r.name,
  subtitle: 'Career track',
  to: '/careers',
  group: 'Pages',
  keywords: `${r.name} ${r.blurb} ${r.focus.join(' ')} career role`,
}))

export const searchIndex: SearchItem[] = [
  ...pageItems,
  ...subjectItems,
  ...moduleItems,
  ...labItems,
  ...roleItems,
]
