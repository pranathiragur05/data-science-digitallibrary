import { student } from '../data/student'
import { subjects } from '../data/subjects'
import photoUrl from '../assets/pranathi-photo.webp'

/** The student ID card. `compact` shrinks it for narrow panels. */
export function StudentCard({ compact = false }: { compact?: boolean }) {
  const codes = subjects.map((s) => s.code).join(' · ')

  return (
    <div className={compact ? 'idcard idcard-compact' : 'idcard'} id="idcard">
      <div className="idcard-grain" aria-hidden="true" />
      <header className="idcard-head">
        <span className="idcard-crest" aria-hidden="true">◆</span>
        <div className="idcard-uni">
          <strong>{student.university}</strong>
          <small>{student.department}</small>
        </div>
        <span className="idcard-session">{student.session}</span>
      </header>

      <div className="idcard-body">
        <div className="idcard-photo">
          <img src={photoUrl} alt={student.name} />
        </div>
        <div className="idcard-fields">
          <p className="idcard-name">{student.name}</p>
          <p className="idcard-programme">{student.programme}</p>
          <dl>
            <div><dt>Roll no</dt><dd>{student.roll}</dd></div>
            <div><dt>Section</dt><dd>{student.section}</dd></div>
            <div><dt>Year</dt><dd>{student.year}</dd></div>
            <div><dt>Faculty</dt><dd>{student.faculty}</dd></div>
          </dl>
        </div>
        <div className="idcard-qr" aria-hidden="true">
          <span className="qr-grid" />
          <small>{student.initials}</small>
        </div>
      </div>

      <footer className="idcard-foot">
        <span className="idcard-barcode" aria-hidden="true" />
        <span className="idcard-code">{student.roll}</span>
        <span className="idcard-subjects">{codes}</span>
      </footer>
    </div>
  )
}
