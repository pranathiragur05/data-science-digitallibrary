import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navGroups } from '../lib/nav'
import { useProgress } from '../lib/progress'
import { site, student } from '../data/student'
import { AppIcon } from './icons'
import { CommandPalette } from './CommandPalette'

const flatLinks = navGroups.flatMap((g) => g.links)

export function AppShell({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false)
  const [palette, setPalette] = useState(false)
  const { pathname } = useLocation()
  const { stats } = useProgress()

  useEffect(() => {
    setDrawer(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => !p)
      }
      if (e.key === 'Escape') setDrawer(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const section =
    pathname === '/'
      ? 'Home'
      : flatLinks.find((l) => l.to !== '/' && pathname.startsWith(l.to))?.label ?? 'Library'

  return (
    <div className="shell">
      <aside className={`rail ${drawer ? 'is-open' : ''}`}>
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M16 4.5 25 19l-9 8.5L7 19z" fill="currentColor" opacity="0.92" />
              <path d="M16 10.5 20.5 19 16 23l-4.5-4z" fill="#08101d" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>{site.name}</strong>
            <small>Digital library</small>
          </span>
        </Link>

        <nav className="rail-nav" aria-label="Primary">
          {navGroups.map((group) => (
            <div className="rail-group" key={group.label}>
              <p className="rail-label">{group.label}</p>
              {group.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `rail-link ${isActive ? 'is-active' : ''}`}
                >
                  <AppIcon name={link.icon} width={16} height={16} />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="rail-foot">
          <Link to="/id-card" className="rail-student">
            <span className="avatar">{student.initials}</span>
            <span className="rail-student-text">
              <strong>{student.name}</strong>
              <small>{student.roll}</small>
            </span>
          </Link>
          <div className="rail-streak">
            <AppIcon name="spark" width={13} height={13} />
            <span>{stats.streak}-day streak</span>
            <em>{stats.mastery}% mastery</em>
          </div>
        </div>
      </aside>

      {drawer ? (
        <button className="rail-scrim" aria-label="Close menu" onClick={() => setDrawer(false)} />
      ) : null}

      <div className="shell-main">
        <header className="topbar">
          <button className="icon-btn rail-toggle" onClick={() => setDrawer(true)} aria-label="Open menu">
            <AppIcon name="menu" width={18} height={18} />
          </button>

          <div className="topbar-crumb">
            <Link to="/" className="crumb-root">
              {site.name}
            </Link>
            <span className="crumb-sep">/</span>
            <span>{section}</span>
          </div>

          <div className="topbar-right">
            <button className="search-trigger" onClick={() => setPalette(true)}>
              <AppIcon name="search" width={15} height={15} />
              <span>Search the library</span>
              <kbd>Ctrl K</kbd>
            </button>
            <Link to="/id-card" className="topbar-avatar" title={student.name}>
              {student.initials}
            </Link>
          </div>
        </header>

        <main className="main">{children}</main>

        <footer className="site-foot">
          <div className="foot-brand">
            <span className="foot-mark" aria-hidden="true">◆</span>
            <span>
              <strong>{site.fullName}</strong>
              <small>{student.university} · {student.department}</small>
            </span>
          </div>
          <div className="foot-links">
            <Link to="/about">Colophon</Link>
            <Link to="/id-card">ID card</Link>
            {student.linkedin ? (
              <a href={student.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            ) : null}
            {student.github ? (
              <a href={student.github} target="_blank" rel="noreferrer">GitHub</a>
            ) : null}
          </div>
          <p className="foot-note">
            {site.edition} · built for {student.programme} · progress saved on this device
          </p>
        </footer>
      </div>

      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  )
}
