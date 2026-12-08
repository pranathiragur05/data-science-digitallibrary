import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PageHead, Badge } from '../components/ui'
import { AppIcon } from '../components/icons'

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<any>
  }
}

const PYODIDE_VERSION = '0.26.4'
const CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`
const STORAGE_KEY = 'aurum.playground.code'

type Phase = 'idle' | 'loading' | 'running' | 'ready' | 'error'

const SAMPLES = [
  {
    id: 'numpy',
    label: 'NumPy',
    code: `import numpy as np

marks = np.array([72, 85, 91, 64, 78, 88])
scaled = (marks - marks.min()) / (marks.max() - marks.min())

print("shape :", marks.shape)
print("mean  :", marks.mean().round(2))
print("std   :", marks.std().round(2))
print("scaled:", scaled.round(3))
`,
  },
  {
    id: 'basics',
    label: 'Pure Python',
    code: `# No packages needed — runs instantly
marks = [72, 85, 91, 64, 78, 88]

print("marks  :", marks)
print("mean   :", round(sum(marks) / len(marks), 2))
print("range  :", max(marks) - min(marks))
print("above 80:", [m for m in marks if m > 80])
`,
  },
  {
    id: 'pandas',
    label: 'Pandas',
    code: `import pandas as pd

df = pd.DataFrame({
    "branch": ["DS", "DS", "CSE", "DS", "CSE"],
    "marks": [78, 64, 91, 55, 88],
})

print(df)
print()
print(df.groupby("branch")["marks"].agg(["mean", "max"]))
`,
  },
  {
    id: 'plot',
    label: 'Matplotlib',
    code: `import numpy as np
import matplotlib.pyplot as plt

hours = np.arange(1, 9)
marks = np.array([40, 50, 45, 62, 58, 70, 68, 80])

fig, ax = plt.subplots(figsize=(6, 3.4))
ax.scatter(hours, marks, color="#d9b46c", s=46, zorder=3)
m, b = np.polyfit(hours, marks, 1)
ax.plot(hours, m * hours + b, color="#7c9bc7", linewidth=1.6)
ax.set_title("Study hours vs marks")
ax.set_xlabel("hours")
ax.set_ylabel("marks")
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()
`,
  },
]

const FIGURE_CODE = `import base64, io
_imgs = []
try:
    import matplotlib.pyplot as _plt
    for _n in _plt.get_fignums():
        _buf = io.BytesIO()
        _plt.figure(_n).savefig(_buf, format="png", dpi=110, bbox_inches="tight")
        _imgs.append(base64.b64encode(_buf.getvalue()).decode())
    _plt.close("all")
except Exception:
    pass
_imgs
`

let runtimePromise: Promise<any> | null = null

function ensureRuntime(): Promise<any> {
  if (runtimePromise) return runtimePromise
  runtimePromise = new Promise((resolve, reject) => {
    const boot = () => {
      if (!window.loadPyodide) {
        reject(new Error('Python runtime unavailable in this browser.'))
        return
      }
      window
        .loadPyodide({ indexURL: CDN })
        .then((py: any) => resolve(py))
        .catch((err: unknown) => reject(err))
    }
    if (window.loadPyodide) {
      boot()
      return
    }
    const script = document.createElement('script')
    script.src = `${CDN}pyodide.js`
    script.onload = boot
    script.onerror = () => {
      runtimePromise = null
      reject(new Error('Could not download the Python runtime. Check the connection and try again.'))
    }
    document.head.appendChild(script)
  })
  return runtimePromise
}

export default function Playground() {
  const location = useLocation()
  const incoming = (location.state as { code?: string } | null)?.code

  const [code, setCode] = useState<string>(() => {
    try {
      return incoming ?? localStorage.getItem(STORAGE_KEY) ?? SAMPLES[0].code
    } catch {
      return SAMPLES[0].code
    }
  })
  const [phase, setPhase] = useState<Phase>('idle')
  const [stdout, setStdout] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [ms, setMs] = useState<number | null>(null)
  const [sample, setSample] = useState('numpy')
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const busy = phase === 'loading' || phase === 'running'

  useEffect(() => {
    if (incoming) {
      setCode(incoming)
      setSample('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incoming])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      /* ignore quota errors */
    }
  }, [code])

  const run = async () => {
    if (busy) return
    const started = performance.now()
    const out: string[] = []
    setStdout('')
    setImages([])
    setError(null)
    setMs(null)

    try {
      setPhase('loading')
      const py = await ensureRuntime()
      setPhase('running')
      py.setStdout({ batched: (line: string) => out.push(line) })
      py.setStderr({ batched: (line: string) => out.push(line) })

      try {
        await py.loadPackagesFromImports(code)
      } catch {
        /* unknown imports surface as a Python error below */
      }

      const result = await py.runPythonAsync(code + '\n')
      if (result !== undefined && result !== null) {
        out.push(String(result))
        if (typeof result.destroy === 'function') result.destroy()
      }

      const figures = await py.runPythonAsync(FIGURE_CODE)
      const list = figures && typeof figures.toJs === 'function' ? figures.toJs() : []
      if (figures && typeof figures.destroy === 'function') figures.destroy()

      setImages(Array.isArray(list) ? list.slice(0, 4) : [])
      setStdout(out.join('\n'))
      setPhase('ready')
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setStdout(out.join('\n'))
      setError(message.trim())
      setPhase('error')
    } finally {
      setMs(Math.round(performance.now() - started))
    }
  }

  const loadSample = (id: string) => {
    const found = SAMPLES.find((s) => s.id === id)
    if (!found) return
    setSample(id)
    setCode(found.code)
    setStdout('')
    setImages([])
    setError(null)
    setPhase('idle')
    editorRef.current?.focus()
  }

  const statusLabel =
    phase === 'loading'
      ? 'Downloading runtime…'
      : phase === 'running'
        ? 'Running…'
        : phase === 'ready'
          ? 'Finished'
          : phase === 'error'
            ? 'Error'
            : 'Ready to run'

  return (
    <div className="page">
      <PageHead
        kicker="Pyodide · WebAssembly"
        title={
          <>
            A Python <em>workbench</em>.
          </>
        }
        lede="Real CPython 3.12 compiled to WebAssembly. NumPy, Pandas, SciPy, scikit-learn and Matplotlib are installed on first import — nothing to set up on your machine."
        aside={
          <div className="head-facts">
            <div><span>Runtime</span><strong>3.12</strong></div>
            <div><span>Version</span><strong>{PYODIDE_VERSION}</strong></div>
            <div><span>Network</span><strong>on demand</strong></div>
          </div>
        }
      />

      <div className="play-toolbar">
        <div className="chips">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              className={`chip-btn ${sample === s.id ? 'is-active' : ''}`}
              onClick={() => loadSample(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="play-actions">
          <span className={`play-status play-${phase}`}>{statusLabel}</span>
          <button
            className="code-btn"
            type="button"
            onClick={() => {
              setCode(SAMPLES[0].code)
              setSample('numpy')
              setStdout('')
              setImages([])
              setError(null)
            }}
          >
            <AppIcon name="reset" width={13} height={13} />
            Reset
          </button>
          <button className="run-btn" onClick={run} disabled={busy} type="button">
            <AppIcon name="play" width={13} height={13} />
            {busy ? 'Working…' : 'Run'}
            <kbd>Ctrl ↵</kbd>
          </button>
        </div>
      </div>

      <div className="play-grid">
        <div className="editor-panel">
          <div className="panel-top">
            <span className="panel-title">
              <span className="code-dot" />
              main.py
            </span>
            <span className="mono muted small">{code.split('\n').length} lines</span>
          </div>
          <textarea
            ref={editorRef}
            className="editor"
            value={code}
            spellCheck={false}
            aria-label="Python source code"
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Tab') {
                e.preventDefault()
                const el = e.currentTarget
                const start = el.selectionStart
                const end = el.selectionEnd
                const next = `${code.slice(0, start)}  ${code.slice(end)}`
                setCode(next)
                requestAnimationFrame(() => {
                  el.selectionStart = el.selectionEnd = start + 2
                })
              }
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault()
                void run()
              }
            }}
          />
        </div>

        <div className="output-panel">
          <div className="panel-top">
            <span className="panel-title">
              <Badge tone={phase === 'error' ? 'muted' : 'gold'}>stdout</Badge>
            </span>
            <span className="mono muted small">{ms !== null ? `${ms} ms` : '—'}</span>
          </div>

          <div className="console">
            {error ? (
              <div className="run-error">
                <strong>Traceback</strong>
                <pre>{error}</pre>
              </div>
            ) : null}

            {stdout ? (
              <pre className="console-out">{stdout}</pre>
            ) : !error ? (
              <p className="console-empty">
                Run the script to see output here. The first run downloads the runtime and any
                imported packages, so give it a few seconds.
              </p>
            ) : null}

            {images.length > 0 ? (
              <div className="figures">
                {images.map((src, i) => (
                  <figure key={i}>
                    <img src={`data:image/png;base64,${src}`} alt={`Matplotlib figure ${i + 1}`} />
                    <figcaption>figure {i + 1}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="play-foot">
        <span><kbd>Ctrl</kbd> + <kbd>↵</kbd> run</span>
        <span><kbd>Tab</kbd> indent</span>
        <span>Code is saved on this device</span>
        <a href="https://pyodide.org" target="_blank" rel="noreferrer" className="text-link">
          Powered by Pyodide <AppIcon name="external" width={12} height={12} />
        </a>
      </div>
    </div>
  )
}
