// Tiny PDF writer. It makes an A4 document with Helvetica text and JPEG
// pictures, so a module can be downloaded without adding a dependency.

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN = 54
const MAX_W = PAGE_W - MARGIN * 2
const MAX_IMG_H = 380

export type PdfImage = { jpeg: Uint8Array; width: number; height: number; caption: string }
export type PdfFigure = { after: number; image: PdfImage }
export type PdfBlock = { heading: string; paragraphs: string[]; figures?: PdfFigure[] }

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

type Item =
  | { kind: 'text'; text: string; font: 'F1' | 'F2'; size: number; gap: number }
  | { kind: 'image'; index: number; w: number; h: number; caption: string }

type PagePlan = { ops: string[]; images: number[] }

function plan(items: Item[]): PagePlan[] {
  const pages: PagePlan[] = []
  let page: PagePlan = { ops: [], images: [] }
  let y = PAGE_H - MARGIN

  const flush = () => {
    pages.push(page)
    page = { ops: [], images: [] }
    y = PAGE_H - MARGIN
  }

  const text = (line: string, font: 'F1' | 'F2', size: number, gap: number) => {
    if (y - size < MARGIN + 24) flush()
    page.ops.push(`BT /${font} ${size} Tf ${MARGIN} ${y.toFixed(2)} Td (${esc(line)}) Tj ET`)
    y -= size + gap
  }

  for (const item of items) {
    if (item.kind === 'text') {
      if (item.text === '') {
        if (y - item.gap < MARGIN + 24) flush()
        else y -= item.gap
        continue
      }
      text(item.text, item.font, item.size, item.gap)
      continue
    }

    if (y - item.h < MARGIN + 24) flush()
    const x = MARGIN + (MAX_W - item.w) / 2
    page.ops.push(
      `q ${item.w.toFixed(2)} 0 0 ${item.h.toFixed(2)} ${x.toFixed(2)} ${(y - item.h).toFixed(2)} cm /Im${item.index + 1} Do Q`,
    )
    page.images.push(item.index)
    y -= item.h + 6
    for (const line of wrap(toAscii(item.caption), 9, false)) {
      text(line, 'F1', 9, 3)
    }
    y -= 10
  }

  flush()
  return pages
}

function latin1(text: string): Uint8Array {
  const out = new Uint8Array(text.length)
  for (let i = 0; i < text.length; i += 1) out[i] = text.charCodeAt(i) & 0xff
  return out
}

export function buildPdf(title: string, subtitle: string, blocks: PdfBlock[]): Uint8Array {
  const images: PdfImage[] = []
  const items: Item[] = []

  items.push({ kind: 'text', text: toAscii(title), font: 'F2', size: 20, gap: 14 })
  for (const part of toAscii(subtitle).split('\n').filter(Boolean)) {
    items.push({ kind: 'text', text: part, font: 'F1', size: 10.5, gap: 4 })
  }
  items.push({ kind: 'text', text: '', font: 'F1', size: 10, gap: 12 })

  const pushFigures = (figures: PdfFigure[] | undefined, after: number) => {
    for (const figure of figures ?? []) {
      if (figure.after !== after) continue
      const index = images.length
      images.push(figure.image)
      const ratio = figure.image.height / Math.max(1, figure.image.width)
      let w = MAX_W
      let h = w * ratio
      if (h > MAX_IMG_H) {
        h = MAX_IMG_H
        w = h / ratio
      }
      items.push({ kind: 'image', index, w, h, caption: figure.image.caption })
    }
  }

  blocks.forEach((block, index) => {
    for (const line of wrap(toAscii(`${String(index + 1).padStart(2, '0')}  ${block.heading}`), 14, true)) {
      items.push({ kind: 'text', text: line, font: 'F2', size: 14, gap: 5 })
    }
    items.push({ kind: 'text', text: '', font: 'F1', size: 9, gap: 3 })
    block.paragraphs.forEach((para, i) => {
      for (const line of wrap(toAscii(para), 11, false)) {
        items.push({ kind: 'text', text: line, font: 'F1', size: 11, gap: 4.6 })
      }
      items.push({ kind: 'text', text: '', font: 'F1', size: 8, gap: 4 })
      pushFigures(block.figures, i + 1)
    })
    pushFigures(block.figures, block.paragraphs.length)
  })

  const pages = plan(items)
  const count = pages.length
  const firstPageObj = 5 + images.length
  const totalObjs = 4 + images.length + count * 2

  const bodies = new Map<number, Uint8Array>()
  bodies.set(1, latin1('<< /Type /Catalog /Pages 2 0 R >>'))
  const kids = pages.map((_, i) => `${firstPageObj + i * 2} 0 R`).join(' ')
  bodies.set(2, latin1(`<< /Type /Pages /Count ${count} /Kids [${kids}] >>`))
  bodies.set(3, latin1('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'))
  bodies.set(4, latin1('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'))

  images.forEach((image, i) => {
    const head = latin1(
      `<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.jpeg.length} >>\nstream\n`,
    )
    const body = new Uint8Array(head.length + image.jpeg.length + 10)
    body.set(head, 0)
    body.set(image.jpeg, head.length)
    body.set(latin1('\nendstream'), head.length + image.jpeg.length)
    bodies.set(5 + i, body)
  })

  pages.forEach((page, i) => {
    const pageId = firstPageObj + i * 2
    const contentId = pageId + 1
    const footer = `BT /F1 8 Tf ${MARGIN} 30 Td (Page ${i + 1} of ${count}) Tj ET`
    const stream = latin1(`${page.ops.join('\n')}\n${footer}`)
    const xobj = page.images.length
      ? ` /XObject << ${page.images.map((idx) => `/Im${idx + 1} ${5 + idx} 0 R`).join(' ')} >>`
      : ''
    bodies.set(
      pageId,
      latin1(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] ` +
          `/Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xobj} >> /Contents ${contentId} 0 R >>`,
      ),
    )
    const head = latin1(`<< /Length ${stream.length} >>\nstream\n`)
    const body = new Uint8Array(head.length + stream.length + 10)
    body.set(head, 0)
    body.set(stream, head.length)
    body.set(latin1('\nendstream'), head.length + stream.length)
    bodies.set(contentId, body)
  })

  const parts: Uint8Array[] = [latin1('%PDF-1.4\n')]
  let size = parts[0].length
  const offsets = new Array<number>(totalObjs + 1).fill(0)
  for (let id = 1; id <= totalObjs; id += 1) {
    const body = bodies.get(id)
    if (!body) throw new Error(`pdf: missing object ${id}`)
    offsets[id] = size
    const open = latin1(`${id} 0 obj\n`)
    const close = latin1('\nendobj\n')
    parts.push(open, body, close)
    size += open.length + body.length + close.length
  }

  const xref = size
  let tail = `xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`
  for (let id = 1; id <= totalObjs; id += 1) tail += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`
  tail += `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  parts.push(latin1(tail))

  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let at = 0
  for (const part of parts) {
    out.set(part, at)
    at += part.length
  }
  return out
}

/** Draw a picture onto white and return it as JPEG bytes the PDF writer can embed. */
export async function loadPdfImage(src: string, caption: string): Promise<PdfImage | null> {
  try {
    const img = new Image()
    img.src = src
    await img.decode()
    const natural = Math.max(1, img.naturalWidth)
    const scale = Math.min(1, 1400 / natural)
    const width = Math.max(1, Math.round(img.naturalWidth * scale))
    const height = Math.max(1, Math.round(img.naturalHeight * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
    ctx.drawImage(img, 0, 0, width, height)
    const base64 = canvas.toDataURL('image/jpeg', 0.88).split(',')[1] ?? ''
    const bin = atob(base64)
    const jpeg = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i += 1) jpeg[i] = bin.charCodeAt(i)
    return { jpeg, width, height, caption }
  } catch {
    return null
  }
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
