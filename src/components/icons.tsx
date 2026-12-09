import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = (props: P) => ({
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
})

export const Icon = {
  home: (p: P) => (
    <svg {...base(p)}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  ),
  layers: (p: P) => (
    <svg {...base(p)}>
      <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
      <path d="m4 12.5 8 4.5 8-4.5" />
      <path d="m4 17 8 4.5 8-4.5" />
    </svg>
  ),
  book: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v18H5.5A1.5 1.5 0 0 1 4 19.5v-15Z" />
      <path d="M4 17.5A1.5 1.5 0 0 1 5.5 16H19" />
      <path d="M8 7.5h7" />
    </svg>
  ),
  flask: (p: P) => (
    <svg {...base(p)}>
      <path d="M9 3h6" />
      <path d="M10 3v5.5L5.2 17A2.2 2.2 0 0 0 7.1 20.5h9.8A2.2 2.2 0 0 0 18.8 17L14 8.5V3" />
      <path d="M7.2 14.5h9.6" />
    </svg>
  ),
  terminal: (p: P) => (
    <svg {...base(p)}>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="m7 9.5 3 2.5-3 2.5" />
      <path d="M13 15h4" />
    </svg>
  ),
  compass: (p: P) => (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5.5-5.5 2 2-5.5 5.5-2Z" />
    </svg>
  ),
  briefcase: (p: P) => (
    <svg {...base(p)}>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M3 12.5h18" />
    </svg>
  ),
  trophy: (p: P) => (
    <svg {...base(p)}>
      <path d="M8 4h8v5.5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5.5a2.5 2.5 0 0 0 0 5H8.4" />
      <path d="M16 6h2.5a2.5 2.5 0 0 1 0 5h-2.4" />
      <path d="M12 13.5V17" />
      <path d="M9.6 17h4.8c.4 1.6.9 2.4 1.6 3H8c.7-.6 1.2-1.4 1.6-3Z" />
    </svg>
  ),
  card: (p: P) => (
    <svg {...base(p)}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
      <circle cx="8.5" cy="11.5" r="2" />
      <path d="M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4" />
      <path d="M14.5 10.5h4M14.5 13.5h4" />
    </svg>
  ),
  info: (p: P) => (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6" />
      <path d="M12 7.6v.2" />
    </svg>
  ),
  search: (p: P) => (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  ),
  arrow: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 12h15" />
      <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    </svg>
  ),
  check: (p: P) => (
    <svg {...base(p)}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  ),
  copy: (p: P) => (
    <svg {...base(p)}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 6.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h.5" />
    </svg>
  ),
  play: (p: P) => (
    <svg {...base(p)}>
      <path d="M8 5.5 18.5 12 8 18.5v-13Z" />
    </svg>
  ),
  spark: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18l-1.8-5.4L4.5 10.8 10.2 9 12 3.5Z" />
    </svg>
  ),
  menu: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p: P) => (
    <svg {...base(p)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  ),
  github: (p: P) => (
    <svg {...base(p)}>
      <path d="M9 20.5c-3.5 1-4-2-5.5-2.5M15 20.5v-3c0-1 .1-1.4-.5-2 2.3-.3 3.9-1.2 3.9-4.3a3.4 3.4 0 0 0-1-2.4 3.2 3.2 0 0 0-.1-2.4s-.8-.3-2.7 1a9.3 9.3 0 0 0-4.8 0c-1.9-1.3-2.7-1-2.7-1a3.2 3.2 0 0 0-.1 2.4 3.4 3.4 0 0 0-1 2.4c0 3 1.6 4 3.9 4.3-.6.6-.6 1.2-.5 2v3.4" />
    </svg>
  ),
  linkedin: (p: P) => (
    <svg {...base(p)}>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M7.5 10.5V17" />
      <path d="M7.5 7.6v.2" />
      <path d="M11.5 17v-3.6a2.4 2.4 0 0 1 4.8 0V17" />
      <path d="M11.5 10.5V17" />
    </svg>
  ),
  print: (p: P) => (
    <svg {...base(p)}>
      <path d="M7 9V4h10v5" />
      <rect x="4" y="9" width="16" height="7" rx="2" />
      <path d="M7 14h10v6H7z" />
    </svg>
  ),
  download: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 4v11" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  ),
  reset: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 5.5V11h5.5" />
      <path d="M4.6 11a7.6 7.6 0 1 1 1.2 6" />
    </svg>
  ),
  external: (p: P) => (
    <svg {...base(p)}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h4.5" />
    </svg>
  ),
}

export type IconName = keyof typeof Icon

export function AppIcon({ name, ...props }: { name: string } & P) {
  const render = Icon[name as IconName] ?? Icon.book
  return render(props)
}
