import { student } from '../data/student'
import { Card, PageHead, Btn } from '../components/ui'
import { AppIcon } from '../components/icons'

const skills = [
  'Python',
  'Java',
  'C',
  'SQL',
  'Power BI',
  'Pandas',
  'Scikit-learn',
  'Streamlit',
]

const projects = [
  {
    name: 'Predictive Maintenance System',
    detail:
      'A machine-learning project on equipment sensor data. It finds the patterns that come before a failure. Built with Python, Pandas, Scikit-learn and Streamlit.',
  },
  {
    name: 'Road Analysis Dashboard',
    detail:
      'An interactive Power BI dashboard on road data. It shows the main insights as visual reports.',
  },
  {
    name: 'Blinkit Sales Analysis Dashboard',
    detail:
      'A Power BI dashboard on sales performance, product trends and outlet-level business numbers.',
  },
]

const education = [
  {
    course: 'B.Tech — Computer Science and Engineering (Data Science)',
    place: 'Mohan Babu University',
    note: `3rd year · ${student.year} · CGPA ${student.cgpa}`,
  },
  {
    course: 'Intermediate',
    place: 'Chaitanya Junior College',
    note: '96%',
  },
  {
    course: 'SSC',
    place: 'Prasanna Bharathi High School, Tirupati',
    note: '',
  },
]

const certificates = [
  'HackerRank — Java (Basic)',
  'HackerRank — Python (2 stars)',
  `Academic achievement — CGPA ${student.cgpa}`,
]

const interests = [
  'Data Science',
  'Data Analytics',
  'Artificial Intelligence',
  'Machine Learning',
]

export default function About() {
  return (
    <div className="page">
      <PageHead
        kicker="Resume"
        title={student.name}
        lede={`B.Tech CSE (Data Science) student and aspiring data scientist. ${student.location}, India.`}
        aside={
          <div className="head-facts">
            <div><span>Course</span><strong>B.Tech CSE (Data Science)</strong></div>
            <div><span>Year</span><strong>3rd year · {student.year}</strong></div>
            <div><span>CGPA</span><strong>{student.cgpa}</strong></div>
          </div>
        }
      />

      <div className="about-grid">
        <Card className="about-card">
          <p className="kicker">Career objective</p>
          <h2 className="serif">Solve real problems with data.</h2>
          <p>
            A third-year Computer Science student in Data Science, with a strong academic record
            and hands-on work in Python, SQL, Power BI and machine learning.
          </p>
          <p>
            I want to use my analytical and programming skills on real problems, and keep building
            experience that industry needs.
          </p>
          <div className="about-links">
            {student.linkedin ? (
              <a className="text-link" href={student.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <AppIcon name="external" width={12} height={12} />
              </a>
            ) : null}
            <a className="text-link" href={`mailto:${student.email}`}>
              Email <AppIcon name="external" width={12} height={12} />
            </a>
          </div>
        </Card>

        <Card className="about-card">
          <p className="kicker">Education</p>
          <h2 className="serif">Mohan Babu University.</h2>
          <ul className="about-list">
            {education.map((e) => (
              <li key={e.course}>
                <strong>{e.course}</strong> — {e.place}
                {e.note ? ` · ${e.note}` : ''}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="about-card">
          <p className="kicker">Technical skills</p>
          <h2 className="serif">Tools I use.</h2>
          <div className="about-stats">
            {skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <ul className="about-list">
            <li><strong>Programming</strong> — Python, Java, C</li>
            <li><strong>Database</strong> — SQL</li>
            <li><strong>Visualisation</strong> — Power BI</li>
            <li>
              <strong>Core areas</strong> — Data Science, Data Analysis, Artificial Intelligence,
              Machine Learning (foundational knowledge)
            </li>
          </ul>
        </Card>

        <Card className="about-card">
          <p className="kicker">Projects</p>
          <h2 className="serif">Three builds.</h2>
          <ul className="about-list">
            {projects.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong> — {p.detail}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="about-card">
          <p className="kicker">Certifications &amp; achievements</p>
          <h2 className="serif">Proof of work.</h2>
          <ul className="about-list">
            {certificates.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="about-stats">
            {interests.map((i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
        </Card>

        <Card className="about-card">
          <p className="kicker">Contact</p>
          <h2 className="serif">Find me.</h2>
          <ul className="about-list">
            <li><strong>Location</strong> — {student.location}, India</li>
            <li><strong>Phone</strong> — {student.phone}</li>
            <li><strong>Email</strong> — {student.email}</li>
            <li><strong>LinkedIn</strong> — pranathi-ragur-891355381</li>
            {student.github ? <li><strong>GitHub</strong> — pranathiragur05</li> : null}
          </ul>
          <Btn to="/labs" variant="outline" icon="arrow">See my lab work</Btn>
        </Card>
      </div>
    </div>
  )
}
