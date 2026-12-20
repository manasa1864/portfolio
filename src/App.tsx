import { useEffect, useState } from "react"
import { content, type Project } from "./content"
import ProjectPage from "./ProjectPage"
import { ExternalLink, projectHref, useProjectRoute } from "./ui"

const sections = ["profile", "missions", "hackathons", "skills", "experience", "education", "contact"] as const

function Stamp({ small = false }: { small?: boolean }) {
  return (
    <span className={`stamp ${small ? "small" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="stamp-top" d="M 34 100 A 66 66 0 0 1 166 100" />
          <path id="stamp-bottom" d="M 24 100 A 76 76 0 0 0 176 100" />
        </defs>
        <circle cx="100" cy="100" r="94" className="ring-outer" />
        <circle cx="100" cy="100" r="87" className="ring-inner" />
        <text className="arc" fontSize="15" letterSpacing="3">
          <textPath href="#stamp-top" startOffset="50%" textAnchor="middle">
            CLASSIFIED
          </textPath>
        </text>
        <text className="arc" fontSize="13" letterSpacing="2.5">
          <textPath href="#stamp-bottom" startOffset="50%" textAnchor="middle">
            PUBLIC RELEASE
          </textPath>
        </text>
        <g transform="rotate(-8 100 100)">
          <rect x="18" y="78" width="164" height="44" className="band" />
          <rect x="23" y="83" width="154" height="34" className="band-inner" />
          <text
            x="100"
            y="101"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="24"
            letterSpacing="1.5"
            className="band-text"
          >
            TOP SECRET
          </text>
        </g>
      </svg>
    </span>
  )
}

function Landing({
  opening,
  open,
  skip,
}: {
  opening: boolean
  open: () => void
  skip: () => void
}) {
  return (
    <div className={`landing ${opening ? "opening" : ""}`}>
      <div className="grain" />
      <div className="letter">
        <div className="fold left" />
        <div className="fold center">
          <span className="file-no">PERSONNEL FILE · 001</span>
          <button
            className="stamp-button"
            onClick={open}
            aria-label="Open classified portfolio"
            title="Open file"
            disabled={opening}
          >
            <Stamp />
          </button>
          <p className="landing-caption">
            FILE: M. GOPISETTY | CLEARANCE: PUBLIC VIEWING
            <strong>
              {opening ? "Opening file…" : "Tap the stamp to open"}
            </strong>
          </p>
        </div>
        <div className="fold right" />
      </div>
      <button className="skip-button" onClick={skip}>
        Skip animation
      </button>
    </div>
  )
}

function SectionHeader({
  number,
  label,
  title,
  subtitle,
}: {
  number: string
  label: string
  title: string
  subtitle: string
}) {
  return (
    <div className="section-header">
      <span>{number}</span>
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <i aria-hidden="true" />
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-top">
        <div>
          <p className="card-index">MISSION // {project.id}</p>
          <h3>
            <a className="card-link" href={projectHref(project.slug)}>
              {project.name}
            </a>
          </h3>
        </div>
        {project.featured && <span className="featured">Featured</span>}
        {project.status && <span className="dev-tag">{project.status}</span>}
      </div>
      <p className="project-summary">{project.summary}</p>
      <ul>
        {project.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      <div className="chips">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="card-actions">
        <span className="read-more" aria-hidden="true">
          Read the full briefing →
        </span>
        {project.code && (
          <ExternalLink href={project.code}>View code</ExternalLink>
        )}
        {project.demo && (
          <ExternalLink href={project.demo}>Live demo</ExternalLink>
        )}
      </div>
    </article>
  )
}

function Photo() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="photo">
      <span className="paperclip" aria-hidden="true" />
      <div className="photo-image">
        {!failed ? (
          <img
            src={`${import.meta.env.BASE_URL}photo.jpeg`}
            alt="Portrait of Manasa Gopisetty"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="photo-placeholder"
            role="img"
            aria-label="Portrait placeholder for Manasa Gopisetty"
          >
            <i />
            <b />
            <small>PHOTO PENDING</small>
          </div>
        )}
      </div>
      <div className="photo-caption">
        <strong>Subject photo</strong>
        <span>CASE 001 · ID/MG-06</span>
      </div>
    </div>
  )
}

function Header({
  active,
  progress,
  reseal,
}: {
  active: string
  progress: number
  reseal: () => void
}) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top">
          M.G. <span>// DOSSIER</span>
        </a>
        <button
          className="menu"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menu ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        <nav className={menu ? "open" : ""} aria-label="Primary navigation">
          {content.navigation.map((item) => (
            <a
              key={item.id}
              className={active === item.id ? "active" : ""}
              href={`#${item.id}`}
              onClick={() => setMenu(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="text-button" onClick={reseal}>
            Reseal file
          </button>
          <a
            className="button small-button"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download
          >
            Resume
          </a>
        </div>
      </div>
      <div className="progress">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </header>
  )
}

function Portfolio({ reseal }: { reseal: () => void }) {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState("profile")
  const [help, setHelp] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? Math.min((scrollY / max) * 100, 100) : 0)
      let current: string = sections[0]
      sections.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY + innerHeight * 0.35) current = id
      })
      setActive(current)
    }
    scroll()
    addEventListener("scroll", scroll, { passive: true })
    return () => removeEventListener("scroll", scroll)
  }, [])
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id && !id.startsWith("/"))
      document.getElementById(id)?.scrollIntoView()
  }, [])
  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((event.target as HTMLElement).tagName))
        return
      if (event.key === "Escape") setHelp(false)
      if (!["j", "k", "ArrowDown", "ArrowUp"].includes(event.key)) return
      const index = sections.indexOf(active as typeof sections[number])
      const next = Math.max(
        0,
        Math.min(
          sections.length - 1,
          index + (event.key === "j" || event.key === "ArrowDown" ? 1 : -1),
        ),
      )
      if (next !== index) {
        event.preventDefault()
        document
          .getElementById(sections[next])
          ?.scrollIntoView({ behavior: "smooth" })
      }
    }
    addEventListener("keydown", keys)
    return () => removeEventListener("keydown", keys)
  }, [active])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt("Copy this email address:", content.contact.email)
    }
  }
  const subject = encodeURIComponent("Hello Manasa")
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${content.contact.email}&su=${subject}`
  const mailtoHref = `mailto:${content.contact.email}?subject=${subject}`
  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header active={active} progress={progress} reseal={reseal} />
      <button
        className="help-button"
        onClick={() => setHelp(true)}
        aria-label="How to read this file"
        title="How to read this file"
      >
        ?
      </button>
      {help && (
        <div className="dialog-backdrop" onMouseDown={() => setHelp(false)}>
          <div
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="dialog-close"
              onClick={() => setHelp(false)}
              aria-label="Close help"
            >
              ×
            </button>
            <p className="eyebrow">Reader briefing</p>
            <h2 id="help-title">How to read this file</h2>
            <p>
              The dossier language is visual storytelling. Every code name
              includes a plain-English explanation, and nothing real is hidden.
            </p>
            <p>
              Use the sticky navigation, or press J/K and arrow keys to move
              between sections. “Reseal file” returns to the cover.
            </p>
          </div>
        </div>
      )}
      <main className="paper" id="main-content">
        <span className="holes" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">CASE FILE No. 001 · SUBJECT</p>
            <h1>
              Manasa
              <br />
              Gopisetty
            </h1>
            <p className="role">{content.profile.role}</p>
            <p className="summary">{content.profile.summary}</p>
            <div className="hero-actions">
              <a className="button" href="#missions">
                View missions
              </a>
              <a
                className="button outline"
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download
              >
                Download resume
              </a>
            </div>
            <div className="status">
              <i />
              {content.profile.status}
            </div>
          </div>
          <Photo />
          <div className="scroll-cue" aria-hidden="true">
            SCROLL TO DECLASSIFY <i />
          </div>
        </section>
        <section id="profile" className="content-section">
          <SectionHeader
            number="01"
            label="Subject profile"
            title="Profile"
            subtitle="Background, focus areas and current objective"
          />
          <div className="profile-grid">
            <div className="lead">
              <p>{content.profile.longSummary}</p>
            </div>
            <dl>
              {content.profileDetails.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="missions" className="content-section">
          <SectionHeader
            number="02"
            label="Mission briefings"
            title="Selected projects"
            subtitle="AI research and software built to solve real problems"
          />
          <div className="projects">
            {content.projects.map((project) => (
              <ProjectCard project={project} key={project.name} />
            ))}
          </div>
        </section>
        <section id="hackathons" className="content-section">
          <SectionHeader
            number="03"
            label="Hackathons"
            title="Field operations"
            subtitle="What I entered, what I built and what it showed"
          />
          <div className="hackathons">
            {content.hackathons.map((h) => (
              <article className="hack-card" key={h.event}>
                <p className="eyebrow">{h.event}</p>
                <h3>{h.project}</h3>
                {h.status && <span className="dev-tag">{h.status}</span>}
                <p className="hack-built">{h.built}</p>
                <p className="hack-result">
                  <strong>Result</strong>
                  {h.result}
                </p>
                <div className="chips">
                  {h.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="hack-links">
                  <a className="external" href={projectHref(h.slug)}>
                    Read the briefing →
                  </a>
                  {h.links.map((link) => (
                    <ExternalLink href={link.url} key={link.label}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="content-section">
          <SectionHeader
            number="04"
            label="Skills inventory"
            title="Technical toolkit"
            subtitle="Languages, frameworks and methods used across my projects"
          />
          <div className="skills">
            {content.skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <div className="chips large">
                  {g.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="experience" className="content-section">
          <SectionHeader
            number="05"
            label="Service record"
            title="Experience"
            subtitle="Fellowships and communities I have worked with"
          />
          <div className="experience">
            {content.experience.map((e) => (
              <article key={e.role + e.org}>
                <div className="exp-when">
                  <span>{e.dates}</span>
                </div>
                <div className="exp-body">
                  <h3>{e.role}</h3>
                  <p className="exp-org">
                    {e.org}
                    {e.kind ? ` · ${e.kind}` : ""} · {e.location}
                  </p>
                  {e.summary && <p className="exp-summary">{e.summary}</p>}
                  {e.tags && (
                    <div className="chips exp-tags">
                      {e.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                  {e.documents && (
                    <ul className="documents exp-docs">
                      {e.documents.map((d) => (
                        <li key={d.label}>
                          <a href={d.url} target="_blank" rel="noreferrer">
                            <span>PDF</span>
                            {d.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {e.slug && (
                    <a className="external" href={projectHref(e.slug)}>
                      Read the briefing →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="education" className="content-section">
          <SectionHeader
            number="06"
            label="Training record"
            title="Education"
            subtitle="Where I have studied"
          />
          <div className="training">
            {content.education.map((item) => (
              <article key={item.degree}>
                <span>{item.years}</span>
                <strong>{item.degree}</strong>
                <p>{item.school}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="content-section">
          <SectionHeader
            number="07"
            label="Establish contact"
            title="Start a conversation"
            subtitle="Research, engineering and collaboration enquiries are welcome"
          />
          <div className="contact-layout">
            <div className="contact-card">
              <p className="eyebrow">Secure channels · Public</p>
              <h3>Let’s build something useful.</h3>
              <p>
                I’m open to AI research, software engineering and thoughtful
                open-source collaborations.
              </p>
              <div className="contact-actions">
                <a
                  className="button"
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Write on Gmail
                </a>
                <a className="button light" href={mailtoHref}>
                  Use my mail app
                </a>
              </div>
              <div className="contact-links">
                <div>
                  <span>Email</span>
                  <a href={`mailto:${content.contact.email}`}>
                    {content.contact.email}
                  </a>
                  <button onClick={copy}>
                    {copied ? "Copied!" : "Copy email"}
                  </button>
                </div>
                <div>
                  <span>GitHub</span>
                  <ExternalLink href={content.contact.github}>
                    @manasa1864
                  </ExternalLink>
                </div>
                <div>
                  <span>LinkedIn</span>
                  <ExternalLink href={content.contact.linkedin}>
                    Manasa Gopisetty
                  </ExternalLink>
                </div>
              </div>
            </div>
            <aside className="open-to">
              <p className="eyebrow">Open to</p>
              <h3>Where I can help</h3>
              <ul>
                {content.contact.openTo.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
              <div className="open-to-footer">
                <div>
                  <span>Based in</span>
                  <strong>{content.profileDetails[2].value}</strong>
                </div>
                <a
                  className="button outline"
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  download
                >
                  Download resume
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <footer>
        <p>
          END OF FILE · Fictional styling for a real portfolio · © 2026 Manasa
          Gopisetty
        </p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default function App() {
  const projectSlug = useProjectRoute()
  const [opened, setOpened] = useState(
    () => sessionStorage.getItem("dossier-opened") === "true",
  )
  const [opening, setOpening] = useState(false)
  const open = (skip = false) => {
    if (opening) return
    setOpening(true)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    setTimeout(
      () => {
        setOpened(true)
        setOpening(false)
        sessionStorage.setItem("dossier-opened", "true")
        scrollTo(0, 0)
      },
      skip ? 0 : reduced ? 300 : 1800,
    )
  }
  const reseal = () => {
    sessionStorage.removeItem("dossier-opened")
    window.history.replaceState(null, "", window.location.pathname)
    scrollTo(0, 0)
    setOpened(false)
  }
  // A direct link to a project skips the cover, and counts as opening the file.
  useEffect(() => {
    if (projectSlug) {
      sessionStorage.setItem("dossier-opened", "true")
      setOpened(true)
    }
  }, [projectSlug])
  useEffect(() => {
    document.body.classList.toggle("locked", !opened && !projectSlug)
    return () => document.body.classList.remove("locked")
  }, [opened, projectSlug])
  if (projectSlug) return <ProjectPage slug={projectSlug} />
  return opened ? (
    <Portfolio reseal={reseal} />
  ) : (
    <Landing opening={opening} open={() => open()} skip={() => open(true)} />
  )
}
