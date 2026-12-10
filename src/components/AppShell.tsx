import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navGroups } from '../lib/nav'
import { useProgress } from '../lib/progress'
import { site, student } from '../data/student'
import { AppIcon } from './icons'
import { CommandPalette } from './CommandPalette'
import { DotField } from './DotField'
import mbuLogo from '../assets/mbu-logo.webp'

const flatLinks = navGroups.flatMap((g) => g.links)

export function AppShell({ children }: { children: ReactNode }) {
  const [palette, setPalette] = useState(false)
  const { stats } = useProgress()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="shell">
      <DotField />
      <div className="topbar">
        <Link to="/" className="topbar-logo" aria-label={`${site.fullName} home`}>
          <img src={mbuLogo} alt="Mohan Babu University" />
        </Link>
      </div>
      <header className="topnav">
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

        <nav className="topnav-nav" aria-label="Primary">
          {flatLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              aria-label={link.label}
              title={link.label}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              <AppIcon name={link.icon} width={15} height={15} />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="topnav-right">
          <Link
            to="/skills"
            className="topnav-streak"
            title={`${stats.streak}-day streak · ${stats.mastery}% mastery`}
          >
            <AppIcon name="spark" width={13} height={13} />
            <span>
              {stats.streak}d · {stats.mastery}%
            </span>
          </Link>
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

      <div className="shell-main">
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
