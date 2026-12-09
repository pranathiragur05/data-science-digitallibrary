import { Link } from 'react-router-dom'
import { getSubject, subjects } from '../data/subjects'
import { hackathons, roles } from '../data/careers'
import { challenges } from '../data/skills'
import { useProgress } from '../lib/progress'
import { student } from '../data/student'
import { subjectProgress } from '../lib/derive'
import { Btn, Card, Ring, SectionHead } from '../components/ui'
import { AppIcon } from '../components/icons'
import { ModuleRow, SubjectPlate } from '../components/rows'
import { StudentCard } from '../components/StudentCard'

export default function Home() {
  const { state, stats, toggle, isDone } = useProgress()
  const ds = getSubject('data-science')!
  const cloud = getSubject('cloud-computing')!

  const role = roles.find((r) => r.id === state.role)
  const picks = (role ? hackathons.filter((h) => h.roles.includes(role.id)) : hackathons).slice(0, 2)

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">
            {student.university} <span className="dot">·</span> {student.department}
          </p>
          <h1 className="display hero-title">
            A library that keeps
            <br />
            your <em>place</em>.
          </h1>
          <p className="lede">
            Lecture notes, sixteen lab experiments and a real Python runtime — for Data Science and
            Cloud Computing. Read a module, run the code, mark it done. Everything you open is
            remembered on this device.
          </p>
          <div className="hero-actions">
            <Btn to="/playground" icon="arrow">
              Open the Python lab
            </Btn>
            <Btn to="/modules" variant="outline">
              Browse modules
            </Btn>
            <Btn to="/careers" variant="outline" icon="trophy">
              Hackathons
            </Btn>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Modules read</dt>
              <dd>
                {stats.modulesDone}
                <span>/{ds.modules.length + cloud.modules.length}</span>
              </dd>
            </div>
            <div>
              <dt>Labs completed</dt>
              <dd>
                {stats.labsDone}
                <span>/{ds.labs.length + cloud.labs.length}</span>
              </dd>
            </div>
            <div>
              <dt>Mastery</dt>
              <dd>
                {stats.mastery}
                <span>%</span>
              </dd>
            </div>
            <div>
              <dt>Streak</dt>
              <dd>
                {stats.streak}
                <span>d</span>
              </dd>
            </div>
          </dl>
        </div>

        <Card className="hero-card hero-id">
          <div className="hero-id-head">
            <p className="kicker">Student ID</p>
            <span className="mono muted">{student.session}</span>
          </div>

          <StudentCard compact />

          <dl className="hero-id-facts">
            <div><dt>Roll number</dt><dd className="mono">{student.roll}</dd></div>
            <div><dt>Programme</dt><dd>{student.programme}</dd></div>
            <div><dt>Semester</dt><dd>{student.year}</dd></div>
            <div><dt>Section</dt><dd>{student.section}</dd></div>
            <div><dt>Faculty</dt><dd>{student.faculty}</dd></div>
          </dl>

          <div className="hero-id-actions">
            <Btn to="/id-card" variant="outline" icon="arrow">
              View ID card
            </Btn>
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
      </section>

      <section className="section">
        <SectionHead
          index="01"
          title="Your shelf"
          meta="Two enrolled courses"
          action={<Link className="text-link" to="/subjects">All subjects <AppIcon name="arrow" width={13} height={13} /></Link>}
        />
        <div className="grid-2">
          {subjects.map((s) => (
            <SubjectPlate key={s.slug} subject={s} progress={subjectProgress(s, state)} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead
          index="02"
          title="Module index"
          meta={`${ds.modules.length + cloud.modules.length} modules · lecture notes`}
          action={<Link className="text-link" to="/modules">Open index <AppIcon name="arrow" width={13} height={13} /></Link>}
        />
        <div className="grid-2 tight">
          <div className="stack">
            <div className="stack-label">
              <span className="swatch swatch-gold" /> Data Science
            </div>
            {ds.modules.map((m) => (
              <ModuleRow
                key={m.id}
                module={m}
                compact
                done={isDone('modules', m.id)}
                onToggle={() => toggle('modules', m.id)}
              />
            ))}
          </div>
          <div className="stack">
            <div className="stack-label">
              <span className="swatch swatch-teal" /> Cloud Computing
            </div>
            {cloud.modules.map((m) => (
              <ModuleRow
                key={m.id}
                module={m}
                compact
                done={isDone('modules', m.id)}
                onToggle={() => toggle('modules', m.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead index="03" title="Practice" meta="Run, solve, repeat" />
        <div className="grid-practice">
          <Card className="promo">
            <div className="promo-top">
              <span className="badge badge-gold">Pyodide · WebAssembly</span>
              <span className="mono muted small">CPython 3.12 in your tab</span>
            </div>
            <h3 className="serif">Python that runs without installing anything.</h3>
            <p className="muted">
              NumPy, Pandas, SciPy, scikit-learn and Matplotlib compile in the browser. Paste any lab
              experiment and run it, then keep the output.
            </p>
            <div className="promo-actions">
              <Btn to="/playground" icon="arrow">Launch playground</Btn>
              <Btn to="/labs" variant="quiet">16 lab scripts</Btn>
            </div>
          </Card>

          <Card className="snapshot">
            <div className="snapshot-top">
              <Ring value={stats.mastery} size={76} />
              <div>
                <p className="kicker">Skill snapshot</p>
                <p className="snapshot-line">
                  {stats.challengesDone} of {challenges.length} challenges solved
                </p>
              </div>
            </div>
            <ul className="mini-list">
              <li><span>Streak</span><strong>{stats.streak} days</strong></li>
              <li><span>Roadmap items</span><strong>{stats.roadmapDone}</strong></li>
              <li><span>Target role</span><strong>{role ? role.name : 'Not set'}</strong></li>
            </ul>
            <Btn to="/skills" variant="outline" icon="arrow">Continue SkillLearn</Btn>
          </Card>
        </div>
      </section>

      <section className="section">
        <SectionHead
          index="04"
          title="Direction"
          meta={role ? `Aligned to ${role.name}` : 'Pick a target role'}
          action={<Link className="text-link" to="/careers">Careers <AppIcon name="arrow" width={13} height={13} /></Link>}
        />
        <div className="grid-2">
          <Card className="role-card">
            <p className="kicker">Target career goal</p>
            {role ? (
              <>
                <h3 className="serif">{role.name}</h3>
                <p className="muted">{role.blurb}</p>
                <div className="chip-row">
                  {role.stack.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 className="serif">No role selected yet</h3>
                <p className="muted">
                  Choose Data Scientist, ML Engineer, Cloud Solutions Architect or Full-Stack AI
                  Developer and the hackathon list here will re-align.
                </p>
              </>
            )}
            <Btn to="/careers" variant="outline" icon="arrow">
              {role ? 'Change role' : 'Select a role'}
            </Btn>
          </Card>

          <div className="stack">
            <div className="stack-label">
              <AppIcon name="trophy" width={13} height={13} />
              {role ? 'Recommended hackathons' : 'Open hackathons'}
            </div>
            {picks.map((h) => (
              <div className="mini-event" key={h.id}>
                <div>
                  <strong>{h.name}</strong>
                  <small>{h.host}</small>
                </div>
                <span className="mini-event-mode">{h.mode}</span>
              </div>
            ))}
            <Link className="text-link" to="/careers">
              See all {hackathons.length} opportunities <AppIcon name="arrow" width={13} height={13} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead index="05" title="Student record" meta="On file" />
        <Card className="record">
          <div className="record-main">
            <span className="record-avatar">{student.initials}</span>
            <div>
              <h3 className="serif">{student.name}</h3>
              <p className="muted small">
                {student.programme} · Section {student.section} · {student.university}
              </p>
            </div>
          </div>
          <dl className="record-facts">
            <div><dt>Roll number</dt><dd className="mono">{student.roll}</dd></div>
            <div><dt>Department</dt><dd>{student.department}</dd></div>
            <div><dt>Faculty</dt><dd>{student.faculty} · {student.facultyRole}</dd></div>
            <div><dt>Enrolled since</dt><dd>{student.since}</dd></div>
          </dl>
          <div className="record-actions">
            <Btn to="/id-card" variant="outline" icon="arrow">View ID card</Btn>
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
      </section>
    </div>
  )
}
