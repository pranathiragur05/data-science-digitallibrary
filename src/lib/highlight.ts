const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const pythonKeywords = [
  'import', 'from', 'as', 'def', 'return', 'if', 'elif', 'else', 'for', 'while',
  'in', 'not', 'and', 'or', 'is', 'None', 'True', 'False', 'with', 'try', 'except',
  'finally', 'class', 'lambda', 'print', 'raise', 'yield', 'global', 'pass', 'break',
  'continue', 'assert',
]

const shellKeywords = [
  'gcloud', 'aws', 'kubectl', 'docker', 'gh', 'cd', 'export', 'echo', 'sudo', 'apt',
  'python3', 'pip', 'curl', 'git', 'npm', 'bash',
]

const dockerKeywords = [
  'FROM', 'RUN', 'COPY', 'ADD', 'ENV', 'WORKDIR', 'USER', 'EXPOSE', 'CMD', 'ARG',
  'ENTRYPOINT', 'LABEL', 'VOLUME', 'AS',
]

const yamlKeywords = ['true', 'false', 'null', 'on', 'off']

function keywordsFor(lang: string) {
  switch (lang) {
    case 'python':
      return pythonKeywords
    case 'shell':
      return shellKeywords
    case 'dockerfile':
      return dockerKeywords
    case 'yaml':
      return yamlKeywords
    default:
      return []
  }
}

export function highlightLine(line: string, lang: string): string {
  const escaped = escapeHtml(line)
  const words = keywordsFor(lang)
  const kw = words.length ? `|\\b(${words.join('|')})\\b` : ''
  const caseFlag = lang === 'dockerfile' || lang === 'yaml' ? 'i' : ''

  let re: RegExp
  try {
    re = new RegExp(
      `(#[^\\n]*)` +
        `|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')` +
        `|(\\b\\d+(?:\\.\\d+)?\\b)` +
        kw,
      `g${caseFlag}`,
    )
  } catch {
    return escaped
  }

  return escaped.replace(re, (match, comment?: string, str?: string, num?: string, word?: string) => {
    if (comment) return `<span class="tok-c">${comment}</span>`
    if (str) return `<span class="tok-s">${str}</span>`
    if (num) return `<span class="tok-n">${num}</span>`
    if (word) return `<span class="tok-k">${word}</span>`
    return match
  })
}

export function highlightCode(code: string, lang: string): string[] {
  return code.replace(/\t/g, '    ').split('\n').map((line) => highlightLine(line, lang))
}
