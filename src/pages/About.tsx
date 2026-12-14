import { student } from '../data/student'
import { AppIcon } from '../components/icons'

const education = [
  {
    course: 'B.Tech — Computer Science and Engineering (Data Science)',
    place: student.university,
    note: `Currently pursuing 3rd year · CGPA: ${student.cgpa}`,
  },
  { course: 'Intermediate', place: 'Chaitanya Junior College', note: '96%' },
  { course: 'SSC', place: 'Prasanna Bharathi High School, Tirupati', note: '' },
]

const skillGroups = [
  { label: 'Programming', value: 'Python, Java, C' },
  { label: 'Database', value: 'SQL' },
  { label: 'Data Visualization', value: 'Power BI' },
  {
    label: 'Core Areas',
    value:
      'Data Science, Data Analysis, Artificial Intelligence, Machine Learning (foundational knowledge)',
  },
]

const projects = [
  {
    name: 'Predictive Maintenance System',
    detail:
      'Developed a machine-learning project using equipment sensor data to identify potential failure patterns. Worked with Python, Pandas, Scikit-learn, and Streamlit.',
  },
  {
    name: 'Road Analysis Dashboard',
    detail:
      'Created an interactive Power BI dashboard to explore road-related data and present key insights through visual reports.',
  },
  {
    name: 'Blinkit Sales Analysis Dashboard',
    detail:
      'Built a Power BI dashboard to examine sales performance, product trends, and outlet-level business metrics.',
  },
]

const achievements = [
  'HackerRank — Java (Basic) Certificate',
  'HackerRank — Python (2 Stars)',
  `Academic achievement: CGPA ${student.cgpa}`,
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
      <article className="resume-sheet">
        <header className="resume-head">
          <h1 className="display resume-name">Pranathi Ragur</h1>
          <p className="resume-role">
            B.Tech CSE (Data Science) Student | Aspiring Data Scientist
          </p>
          <p className="resume-meta">
            Tirupati, Andhra Pradesh, India | {student.phone} | {student.email}
          </p>
          <p className="resume-meta">
            {student.linkedin ? (
              <a className="text-link" href={student.linkedin} target="_blank" rel="noreferrer">
                LinkedIn: www.linkedin.com/in/pranathi-ragur-891355381{' '}
                <AppIcon name="external" width={12} height={12} />
              </a>
            ) : null}
          </p>
        </header>

        <section className="resume-block">
          <h2 className="resume-label">Career objective</h2>
          <p>
            Motivated third-year Computer Science student specializing in Data Science, with a
            strong academic record and practical exposure to Python, SQL, Power BI, and machine
            learning. Interested in applying analytical and programming skills to solve real-world
            problems and continuously building industry-relevant experience.
          </p>
        </section>

        <section className="resume-block">
          <h2 className="resume-label">Education</h2>
          <div className="resume-rows">
            {education.map((e) => (
              <div className="resume-entry" key={e.course}>
                <span>
                  <strong>{e.course}</strong> | {e.place}
                </span>
                {e.note ? <span className="resume-note">{e.note}</span> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block">
          <h2 className="resume-label">Technical skills</h2>
          <div className="resume-rows">
            {skillGroups.map((s) => (
              <div className="resume-entry" key={s.label}>
                <span>
                  <strong>{s.label}</strong>: {s.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block">
          <h2 className="resume-label">Projects</h2>
          <div className="resume-rows">
            {projects.map((p) => (
              <div className="resume-project" key={p.name}>
                <strong>{p.name}</strong>
                <p>{p.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block">
          <h2 className="resume-label">Certifications &amp; achievements</h2>
          <ul className="resume-list">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="resume-block">
          <h2 className="resume-label">Areas of interest</h2>
          <p>{interests.join(' • ')}</p>
        </section>
      </article>
    </div>
  )
}
