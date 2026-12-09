// Tiny text-only PDF writer. It makes an A4 document with Helvetica text,
// so a module can be downloaded without adding a dependency.

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN = 54
const MAX_W = PAGE_W - MARGIN * 2

export type PdfBlock = { heading: string; paragraphs: string[] }

const SUBS: Record<string, string> = {
  '\u2014': '-',
  '\u2013': '-',
  '\u2018': "'",
  '\u2019': "'",
  '\u201c': '"',
  '\u201d': '"',
  '\u2026': '...',
  '\u00a0': ' ',
}

function toAscii(input: string): string {
  let out = ''
  for (const ch of input) {
    const code = ch.codePointAt(0) ?? 32
    out += code < 128 ? ch : SUBS[ch] ?? '?'
  }
  return out
}

function esc(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function wrap(text: string, size: number, bold: boolean): string[] {
  const unit = bold ? 0.56 : 0.5
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (line && next.length * size * unit > MAX_W) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

type Line = { text: string; font: 'F1' | 'F2'; size: number; gap: number }

function typeset(lines: Line[]): string[] {
  const pages: string[] = []
  let ops: string[] = []
  let y = PAGE_H - MARGIN

  const newPage = () => {
    pages.push(ops.join('\n'))
    ops = []
    y = PAGE_H - MARGIN
  }

  const draw = (text: string, font: 'F1' | 'F2', size: number, gap: number) => {
    if (y - size < MARGIN + 24) newPage()
    ops.push(`BT /${font} ${size} Tf ${MARGIN} ${y.toFixed(2)} Td (${esc(text)}) Tj ET`)
    y -= size + gap
  }

  for (const line of lines) {
    draw(line.text, line.font, line.size, line.gap)
  }
  pages.push(ops.join('\n'))
  return pages
}

export function buildPdf(title: string, subtitle: string, blocks: PdfBlock[]): Uint8Array {
  const lines: Line[] = []
  lines.push({ text: toAscii(title), font: 'F2', size: 20, gap: 14 })
  for (const part of toAscii(subtitle).split('\n').filter(Boolean)) {
    lines.push({ text: part, font: 'F1', size: 10.5, gap: 4 })
  }
  lines.push({ text: '', font: 'F1', size: 10, gap: 12 })

  blocks.forEach((block, index) => {
    for (const line of wrap(toAscii(`${String(index + 1).padStart(2, '0')}  ${block.heading}`), 14, true)) {
      lines.push({ text: line, font: 'F2', size: 14, gap: 5 })
    }
    lines.push({ text: '', font: 'F1', size: 9, gap: 3 })
    for (const para of block.paragraphs) {
      for (const line of wrap(toAscii(para), 11, false)) {
        lines.push({ text: line, font: 'F1', size: 11, gap: 4.6 })
      }
      lines.push({ text: '', font: 'F1', size: 8, gap: 4 })
    }
  })

  const pages = typeset(lines)
  const count = pages.length
  const objs: string[] = new Array(4 + count * 2)
  objs[0] = '<< /Type /Catalog /Pages 2 0 R >>'
  const kids = pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ')
  objs[1] = `<< /Type /Pages /Count ${count} /Kids [${kids}] >>`
  objs[2] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
  objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'

  pages.forEach((content, i) => {
    const pageNo = 6 + i * 2
    const footer = `BT /F1 8 Tf ${MARGIN} 30 Td (Page ${i + 1} of ${count}) Tj ET`
    const stream = `${content}\n${footer}`
    objs[pageNo - 1] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] ` +
      `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${pageNo + 1} 0 R >>`
    objs[pageNo] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  })

  let out = '%PDF-1.4\n'
  const offsets: number[] = []
  objs.forEach((body, i) => {
    offsets.push(out.length)
    out += `${i + 1} 0 obj\n${body}\nendobj\n`
  })
  const xref = out.length
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`
  for (const off of offsets) out += `${String(off).padStart(10, '0')} 00000 n \n`
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`

  const bytes = new Uint8Array(out.length)
  for (let i = 0; i < out.length; i += 1) bytes[i] = out.charCodeAt(i) & 0xff
  return bytes
}

export function downloadPdf(filename: string, title: string, subtitle: string, blocks: PdfBlock[]) {
  const bytes = buildPdf(title, subtitle, blocks)
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 4000)
}

export function pdfFilename(moduleNo: number, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `Module-${String(moduleNo).padStart(2, '0')}-${slug}.pdf`
}
