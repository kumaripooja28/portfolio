import { useEffect, useState } from 'react'
import './App.css'

const githubUrl = 'https://github.com/kumaripooja28'
const linkedinUrl = 'https://www.linkedin.com/in/pooja-kumari-a72526322/'
const emailAddress = 'kumaripooja0528@gmail.com'
const currentYear = new Date().getFullYear()
const resumeUrl = `${import.meta.env.BASE_URL}assets/Pooja_Kumari_Resume.pdf`

const skillCategories = [
  {
    title: 'Mobile Development',
    skills: [
      { name: 'Flutter', icon: 'Fl' },
      { name: 'Dart', icon: 'Dt' },
    ],
  },
  {
    title: 'Programming & Query',
    skills: [
      { name: 'Python', icon: 'Py' },
      { name: 'SQL', icon: 'SQ' },
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      { name: 'Django', icon: 'Dj' },
      { name: 'FastAPI', icon: 'FA' },
      { name: 'REST APIs', icon: 'API' },
    ],
  },
  {
    title: 'Databases & Caching',
    skills: [
      { name: 'PostgreSQL', icon: 'Pg' },
      { name: 'Redis', icon: 'Rd' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React Basics', icon: 'Rx' },
    ],
  },
  {
    title: 'Tools & DevOps',
    skills: [
      { name: 'Docker', icon: 'Dk' },
      { name: 'Git', icon: 'Gt' },
    ],
  },
]

const projects = [
  {
    title: 'DocumentMind',
    category: 'Backend',
    number: '01',
    description: 'Built REST APIs for document upload, processing, metadata extraction, and search, with JWT authentication and secure storage.',
    stack: ['Django', 'REST APIs', 'JWT', 'RBAC'],
    repository: 'https://github.com/kumaripooja28/DocumentMind',
  },
  {
    title: 'Quiz-Master',
    category: 'Backend',
    number: '02',
    description: 'Designed APIs for quiz creation, participation, scoring, and result generation with authentication and optimized database workflows.',
    stack: ['JavaScript', 'APIs', 'Authentication', 'Database'],
    repository: 'https://github.com/kumaripooja28/quiz-master',
  },
  {
    title: 'MERN Event App',
    category: 'Full Stack',
    number: '03',
    description: 'Developed backend APIs for event creation, RSVP handling, and event management with React frontend integration.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    repository: 'https://github.com/kumaripooja28/mern-event-app',
  },
]

const filters = ['All', 'Backend', 'Full Stack']

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CodeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const visibleProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  const closeMenu = () => setMenuOpen(false)

  const handleContactSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const senderEmail = form.get('email')
    const message = form.get('message')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\n${message}`)
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className={scrolled ? 'navbar scrolled' : 'navbar'} aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Pooja Kumari, home">
          <span>PK</span><i>.</i>
        </a>
        <button
          className={menuOpen ? 'menu-toggle active' : 'menu-toggle'}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#certifications" onClick={closeMenu}>Certifications</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowIcon /></a>
        </div>
      </nav>

      <main id="main-content">
        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <div className="status-pill"><span /> Available for opportunities</div>
            <p className="hero-kicker">Software Developer <b>/</b> Flutter Developer</p>
            <h1>
              Hi, I&apos;m Pooja.
              <span>I build useful digital products.</span>
            </h1>
            <p className="hero-description">
              I develop responsive mobile interfaces and reliable backend services with Flutter, Python, and REST APIs.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">Explore projects <ArrowIcon /></a>
              <a className="secondary-button" href={resumeUrl} download>Download résumé</a>
            </div>
            <div className="hero-social">
              <a href={githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
            </div>
          </div>

          <div className="code-visual" aria-label="Code-inspired developer illustration">
            <div className="code-window">
              <div className="window-bar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>pooja.dev</span>
                <div className="window-menu">•••</div>
              </div>
              <div className="code-content">
                <div className="line-numbers">1<br />2<br />3<br />4<br />5<br />6<br />7<br />8</div>
                <pre><code><b>const</b> developer = {'{'}{'\n'}
                  {'  '}name: <em>&apos;Pooja Kumari&apos;</em>,{'\n'}
                  {'  '}role: <em>&apos;Software Developer&apos;</em>,{'\n'}
                  {'  '}mobile: [<em>&apos;Flutter&apos;</em>, <em>&apos;Dart&apos;</em>],{'\n'}
                  {'  '}backend: [<em>&apos;Python&apos;</em>, <em>&apos;Django&apos;</em>],{'\n'}
                  {'  '}apis: <em>&apos;RESTful&apos;</em>,{'\n'}
                  {'  '}curious: <em>true</em>{'\n'}
                {'}'}</code></pre>
              </div>
            </div>
            <div className="orbit-card orbit-card-one"><span>Flutter</span></div>
            <div className="orbit-card orbit-card-two"><span>Python</span></div>
            <div className="orbit-card orbit-card-three"><CodeMark /></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>
            <span>Flutter</span><i /> <span>Python</span><i /> <span>Django</span><i /> <span>FastAPI</span><i />
            <span>PostgreSQL</span><i /> <span>REST APIs</span><i /> <span>Docker</span><i /> <span>Flutter</span><i />
            <span>Python</span><i /> <span>Django</span><i /> <span>FastAPI</span><i /> <span>PostgreSQL</span><i />
          </div>
        </div>

        <section className="about section-pad" id="about">
          <div className="section-label"><span>01</span> About me</div>
          <div className="about-grid">
            <h2>Building practical solutions across mobile and backend.</h2>
            <div className="about-copy">
              <p>
                I&apos;m Pooja Kumari, a developer focused on Flutter mobile applications and Python backend development.
                My work includes responsive interfaces, REST API integration, testing, debugging, and Git-based workflows.
              </p>
              <p>
                I enjoy turning functional requirements into clean, maintainable applications and continuously learning across the development stack.
              </p>
              <div className="about-stats">
                <div><strong>Flutter</strong><span>Mobile development</span></div>
                <div><strong>Python</strong><span>Backend &amp; APIs</span></div>
                <div><strong>REST</strong><span>Service integration</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>02</span> Technical skills</div>
              <h2>Tools I work with</h2>
            </div>
            <p>From mobile interfaces to backend services and databases.</p>
          </div>
          <div className="skill-categories">
            {skillCategories.map((category, categoryIndex) => (
              <article className="skill-category" key={category.title}>
                <h3>{category.title}</h3>
                <div className="skill-pills">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skill.name} style={{ '--delay': `${(categoryIndex * 3 + skillIndex) * 70}ms` }}>
                      <b>{skill.icon}</b>{skill.name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>03</span> Featured projects</div>
              <h2>Selected work</h2>
            </div>
          </div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                type="button"
                className={activeFilter === filter ? 'active' : ''}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                key={filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-preview">
                  <div className="preview-noise" />
                  <div className="preview-window">
                    <div className="preview-top"><i /><i /><i /></div>
                    <div className="preview-symbol"><CodeMark /></div>
                    <div className="preview-lines"><span /><span /><span /></div>
                  </div>
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-body">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                    View GitHub <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>04</span> Experience</div>
              <h2>Professional journey</h2>
            </div>
          </div>
          <article className="experience-card">
            <div className="experience-marker"><span /></div>
            <div className="experience-main">
              <div className="experience-title">
                <div>
                  <h3>Flutter Developer (Frontend)</h3>
                  <p>Sarva Suvidhaen Private Limited</p>
                </div>
                <span>Oct 2025 — Present</span>
              </div>
              <p className="experience-description">
                Developed and maintained mobile application features using Flutter, Dart, and Android development tools. Integrated RESTful APIs, built responsive UI components, and carried out application testing, debugging, and validation.
              </p>
              <div className="experience-tags">
                <span>Flutter</span><span>Dart</span><span>REST APIs</span><span>Testing</span><span>Git</span>
              </div>
            </div>
          </article>
          <article className="experience-card experience-secondary">
            <div className="experience-marker"><span /></div>
            <div className="experience-main">
              <div className="experience-title">
                <div>
                  <h3>Web Development Intern</h3>
                  <p>YBI Foundation</p>
                </div>
                <span>Jan 2023 — Apr 2023</span>
              </div>
              <p className="experience-description">
                Contributed to full-stack web development using HTML, CSS, JavaScript, and Python frameworks. Designed responsive dashboards with interactive charts for three live projects, integrated REST APIs, and optimized SQL queries to improve data retrieval speed by 15%.
              </p>
              <div className="experience-tags">
                <span>HTML</span><span>CSS</span><span>JavaScript</span><span>REST APIs</span><span>SQL</span>
              </div>
            </div>
          </article>
        </section>

        <section className="education section-pad" id="education">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>05</span> Education</div>
              <h2>Academic background</h2>
            </div>
          </div>
          <article className="education-card">
            <div className="education-icon">🎓</div>
            <div>
              <span>Sep 2024</span>
              <h3>B.Tech — Computer Science and Engineering</h3>
              <p>Dr. A.P.J. Abdul Kalam Women&apos;s Institute of Technology</p>
              <p className="education-location">Darbhanga, Bihar</p>
              <div className="education-coursework">
                <span>Data Structures</span>
                <span>Database Management</span>
                <span>Probability &amp; Statistics</span>
                <span>Machine Learning</span>
              </div>
            </div>
          </article>
        </section>

        <section className="certifications section-pad" id="certifications">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>06</span> Certifications</div>
              <h2>Certifications &amp; training</h2>
            </div>
          </div>
          <div className="certification-grid">
            <article className="certification-card">
              <div className="certificate-logo">YBI</div>
              <div className="certificate-copy">
                <span>YBI Foundation</span>
                <h3>Data Science</h3>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">YBI</div>
              <div className="certificate-copy">
                <span>YBI Foundation</span>
                <h3>Python DSA</h3>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">YBI</div>
              <div className="certificate-copy">
                <span>YBI Foundation</span>
                <h3>AI and Data Science Internship</h3>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">YBI</div>
              <div className="certificate-copy">
                <span>YBI Foundation</span>
                <h3>Data Science and Machine Learning</h3>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">C</div>
              <div className="certificate-copy">
                <span>Coursera</span>
                <h3>Google Digital Marketing</h3>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">F</div>
              <div className="certificate-copy">
                <span>Forage</span>
                <h3>Cybersecurity Analyst</h3>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">AI</div>
              <div className="certificate-copy">
                <span>Anthropic · Issued Oct 2026</span>
                <h3>Building with the Claude API</h3>
                <p>Credential ID: 7f875vgpfqrt</p>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">AI</div>
              <div className="certificate-copy">
                <span>Anthropic · Issued Aug 2026</span>
                <h3>Certificate of Completion: AI Fluency Framework &amp; Foundations</h3>
                <p>Credential ID: 9rivra9auaov</p>
              </div>
            </article>
            <article className="certification-card">
              <div className="certificate-logo">AI</div>
              <div className="certificate-copy">
                <span>Anthropic · Issued Oct 2026</span>
                <h3>Claude Code in Action</h3>
                <p>Credential ID: kiguteedvdut</p>
              </div>
            </article>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-orb" />
          <div className="section-label"><span>07</span> Contact</div>
          <div className="contact-grid">
            <div>
              <h2>Have a project or role in mind?</h2>
              <p>Let&apos;s discuss opportunities and build something meaningful.</p>
              <p className="contact-note">Submitting this form opens your default email app with the message ready to send. This site does not send or store form data.</p>
            </div>
            <form onSubmit={handleContactSubmit}>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input type="text" name="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input type="email" name="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label>
                <span>Message</span>
                <textarea name="message" placeholder="Tell me about your project or opportunity" rows="5" required />
              </label>
              <button className="primary-button" type="submit">Send message <ArrowIcon /></button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span>PK</span><i>.</i></a>
        <p>© {currentYear} Pooja Kumari</p>
        <div>
          <a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${emailAddress}`}>Email</a>
        </div>
      </footer>
    </div>
  )
}

export default App
