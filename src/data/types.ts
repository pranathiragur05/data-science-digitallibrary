export type Figure = {
  src: string
  caption: string
  /** Show the picture after this many paragraphs (1 = after the first). Default: end of the page. */
  after?: number
}

export type Section = { heading: string; body: string[]; figures?: Figure[] }

export type KeyTerm = { term: string; def: string }

export type Module = {
  id: string
  no: number
  title: string
  summary: string
  minutes: number
  topics: string[]
  sections: Section[]
  terms: KeyTerm[]
}

export type LabLang = 'python' | 'shell' | 'dockerfile' | 'yaml'

export type LabPart = {
  title: string
  code: string
  output: string
}

export type Lab = {
  id: string
  no: number
  title: string
  aim: string
  lang: LabLang
  est: string
  tags: string[]
  parts: LabPart[]
}

export type Subject = {
  slug: string
  code: string
  name: string
  short: string
  tagline: string
  blurb: string
  faculty: string
  accent: 'gold' | 'teal'
  modules: Module[]
  labs: Lab[]
}
