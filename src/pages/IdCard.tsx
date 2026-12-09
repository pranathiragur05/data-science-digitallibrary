import { student } from '../data/student'
import { subjects } from '../data/subjects'
import { Btn, PageHead } from '../components/ui'
import { AppIcon } from '../components/icons'
import { StudentCard } from '../components/StudentCard'

export default function IdCard() {
  const codes = subjects.map((s) => s.code).join(' · ')

  return (
    <div className="page">
      <PageHead
        kicker="Student record"
        title={
          <>
            The <em>ID card</em>.
          </>
        }
        lede="A printable library card for this profile. Everything on it comes from a single configuration file, so updating your details updates the card, the sidebar and every page at once."
        aside={
          <div className="hero-actions">
            <Btn onClick={() => window.print()} icon="print">
              Print card
            </Btn>
            <Btn to="/about" variant="outline">
              How to edit
            </Btn>
          </div>
        }
      />

      <div className="id-wrap">
        <StudentCard />

        <div className="id-facts">
          <p className="kicker">On the card</p>
          <dl>
            <div><dt>Name</dt><dd>{student.name}</dd></div>
            <div><dt>Roll number</dt><dd className="mono">{student.roll}</dd></div>
            <div><dt>Programme</dt><dd>{student.programme}</dd></div>
            <div><dt>Department</dt><dd>{student.department}</dd></div>
            <div><dt>Section</dt><dd>{student.section}</dd></div>
            <div><dt>Faculty</dt><dd>{student.faculty} · {student.facultyRole}</dd></div>
            <div><dt>Location</dt><dd>{student.location}</dd></div>
            <div><dt>Subjects</dt><dd>{codes}</dd></div>
          </dl>
          <div className="id-links">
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
        </div>
      </div>

      <div className="page-foot">
        <span className="muted small">
          Print at A4 landscape — the card is sized to 85 mm and keeps its proportions.
        </span>
      </div>
    </div>
  )
}
