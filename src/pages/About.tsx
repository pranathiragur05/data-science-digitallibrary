import { site, student } from '../data/student'
import { allLabs, allModules, subjects } from '../data/subjects'
import { useProgress } from '../lib/progress'
import { Card, PageHead, SectionHead, Btn } from '../components/ui'
import { AppIcon } from '../components/icons'

export default function About() {
  const { stats, reset } = useProgress()

  const resetAll = () => {
    if (window.confirm('Reset all progress, notes and selections saved on this device?')) reset()
  }

  return (
    <div className="page">
      <PageHead
        kicker="Colophon"
        title={
          <>
            About <em>{site.name}</em>.
          </>
        }
        lede={site.tagline}
        aside={
          <div className="head-facts">
            <div><span>Modules</span><strong>{allModules.length}</strong></div>
            <div><span>Labs</span><strong>{allLabs.length}</strong></div>
            <div><span>Subjects</span><strong>{subjects.length}</strong></div>
          </div>
        }
      />

      <div className="about-grid">
        <Card className="about-card">
          <p className="kicker">What this is</p>
          <h2 className="serif">A study desk, not a portal.</h2>
          <p>
            {site.fullName} collects the reading and practical work for two courses into one
            paced, quiet interface. Notes are typed once and read slowly; code runs where you read it
            rather than in another tab.
          </p>
          <p>
            Everything here belongs to {student.name} — {student.programme}, section{' '}
            {student.section}, {student.university}. The library is a static application: no account,
            no server, no analytics.
          </p>
          <div className="about-links">
            {student.linkedin ? (
              <a className="text-link" href={student.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <AppIcon name="external" width={12} height={12} />
              </a>
            ) : null}
            {student.github ? (
              <a className="text-link" href={student.github} target="_blank" rel="noreferrer">
                GitHub <AppIcon name="external" width={12} height={12} />
              </a>
            ) : null}
          </div>
        </Card>

        <Card className="about-card">
          <p className="kicker">How it works</p>
          <h2 className="serif">Local first.</h2>
          <ul className="about-list">
            <li>
              <strong>Progress</strong> — module and lab completion, notes, roadmap ticks, target
              role and streak live in this browser’s local storage.
            </li>
            <li>
              <strong>Python</strong> — the playground downloads CPython compiled to WebAssembly
              (Pyodide) on first run, then executes entirely on your device.
            </li>
            <li>
              <strong>Search</strong> — Ctrl + K indexes every module, lab, subject and page.
            </li>
          </ul>
          <div className="about-stats">
            <span>{stats.mastery}% mastery</span>
            <span>{stats.streak}-day streak</span>
            <span>{stats.challengesDone} challenges</span>
          </div>
        </Card>

        <Card className="about-card">
          <p className="kicker">Details</p>
          <h2 className="serif">Every name in one file.</h2>
          <p>
            Personal details live in <code>src/data/student.ts</code>. Change the name, roll number,
            faculty or links there and the sidebar, ID card and footer follow.
          </p>
          <p>
            Course content lives in <code>src/data/subjects.ts</code> — modules, sections, key terms,
            lab scripts and expected output. Adding a module is a matter of appending an object.
          </p>
          <Btn to="/id-card" variant="outline" icon="arrow">View the ID card</Btn>
        </Card>

        <Card className="about-card">
          <p className="kicker">Type & colour</p>
          <h2 className="serif">Ink, navy and gold.</h2>
          <div className="swatches">
            <div><span className="swatch-lg" style={{ background: '#070c17' }} /><small>ink</small></div>
            <div><span className="swatch-lg" style={{ background: '#0d1526' }} /><small>navy</small></div>
            <div><span className="swatch-lg" style={{ background: '#d9b46c' }} /><small>gold</small></div>
            <div><span className="swatch-lg" style={{ background: '#8fb0c4' }} /><small>steel</small></div>
            <div><span className="swatch-lg" style={{ background: '#f1e9d8' }} /><small>parchment</small></div>
          </div>
          <p className="muted small">
            Instrument Serif for display, Inter Tight for interface text, JetBrains Mono for code
            and labels.
          </p>
        </Card>
      </div>

      <section className="section">
        <SectionHead index="01" title="Maintenance" meta="Stored only on this device" />
        <div className="maintenance">
          <div>
            <strong>Reset everything</strong>
            <p className="muted small">
              Clears module and lab completion, notes, roadmap ticks, challenge results, the target
              role and the streak. Your saved playground code is separate and remains.
            </p>
          </div>
          <button className="btn btn-outline btn-md" type="button" onClick={resetAll}>
            <span>Reset progress</span>
            <AppIcon name="reset" width={15} height={15} />
          </button>
        </div>
      </section>

      <div className="page-foot">
        <span className="muted small">
          {site.edition} · {student.university} · {student.department}
        </span>
      </div>
    </div>
  )
}
