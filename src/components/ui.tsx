import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AppIcon } from './icons'
import { highlightCode } from '../lib/highlight'

/* ── Button ─────────────────────────────────────────────── */

type BtnProps = {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'outline' | 'quiet'
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit'
}

export function Btn({
  children,
  to,
  href,
  onClick,
  variant = 'solid',
  size = 'md',
  icon,
  className = '',
  disabled,
  type = 'button',
}: BtnProps) {
  const cls = `btn btn-${variant} btn-${size} ${className}`.trim()
  const inner = (
    <>
      <span>{children}</span>
      {icon && <AppIcon name={icon} width={15} height={15} />}
    </>
  )
  if (to) return <Link className={cls} to={to}>{inner}</Link>
  if (href)
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    )
  return (
    <button className={cls} onClick={onClick} disabled={disabled} type={type}>
      {inner}
    </button>
  )
}

/* ── Surfaces ───────────────────────────────────────────── */

export function Card({
  children,
  className = '',
  tone,
}: {
  children: ReactNode
  className?: string
  tone?: 'gold' | 'teal' | 'plain'
}) {
  return <div className={`card ${tone ? `card-${tone}` : ''} ${className}`.trim()}>{children}</div>
}

export function Badge({
  children,
  tone = 'gold',
}: {
  children: ReactNode
  tone?: 'gold' | 'teal' | 'muted'
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function Rule({ label }: { label?: string }) {
  return (
    <div className="rule">
      {label ? <span>{label}</span> : null}
    </div>
  )
}

/* ── Progress ───────────────────────────────────────────── */

export function Ring({
  value,
  size = 72,
  stroke = 5,
  suffix = '%',
  caption,
}: {
  value: number
  size?: number
  stroke?: number
  suffix?: string
  caption?: string
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)))
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const offset = circumference - (clamped / 100) * circumference
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          className="ring-track"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className="ring-value"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring-label">
        {clamped}
        <span>{suffix}</span>
      </div>
      {caption ? <div className="ring-cap">{caption}</div> : null}
    </div>
  )
}

export function Bar({ value, tone = 'gold' }: { value: number; tone?: 'gold' | 'teal' }) {
  const v = Math.min(100, Math.max(0, value))
  return (
    <div className="bar" role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <span className={`bar-fill bar-${tone}`} style={{ width: `${v}%` }} />
    </div>
  )
}

/* ── Headings ───────────────────────────────────────────── */

export function PageHead({
  kicker,
  title,
  lede,
  aside,
}: {
  kicker: string
  title: ReactNode
  lede?: ReactNode
  aside?: ReactNode
}) {
  return (
    <header className="page-head">
      <div className="page-head-main">
        <p className="kicker">{kicker}</p>
        <h1 className="display">{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
      {aside ? <div className="page-head-aside">{aside}</div> : null}
    </header>
  )
}

export function SectionHead({
  index,
  title,
  meta,
  action,
}: {
  index: string
  title: string
  meta?: string
  action?: ReactNode
}) {
  return (
    <div className="section-head">
      <div className="section-title">
        <span className="section-index">{index}</span>
        <h2>{title}</h2>
        {meta ? <span className="section-meta">{meta}</span> : null}
      </div>
      {action ? <div className="section-action">{action}</div> : null}
    </div>
  )
}

/* ── Code ───────────────────────────────────────────────── */

export function CodeBlock({
  code,
  lang = 'python',
  filename,
  actions,
}: {
  code: string
  lang?: string
  filename?: string
  actions?: ReactNode
}) {
  const [copied, setCopied] = useState(false)
  const lines = highlightCode(code, lang)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="code">
      <div className="code-top">
        <span className="code-name">
          <span className="code-dot" />
          {filename ?? lang}
        </span>
        <div className="code-actions">
          {actions}
          <button className="code-btn" onClick={copy} type="button">
            <AppIcon name={copied ? 'check' : 'copy'} width={13} height={13} />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <pre className="code-body">
        <code>
          {lines.map((line, i) => (
            <span className="code-line" key={i} dangerouslySetInnerHTML={{ __html: line || ' ' }} />
          ))}
        </code>
      </pre>
    </div>
  )
}

/* ── Misc ───────────────────────────────────────────────── */

export function StatBlock({ label, value, note }: { label: string; value: ReactNode; note?: string }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      {note ? <span className="stat-note">{note}</span> : null}
    </div>
  )
}

export function MetaRow({ items }: { items: [string, string][] }) {
  return (
    <dl className="meta-row">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
