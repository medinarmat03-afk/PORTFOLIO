import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

/** Edit these values to make the portfolio yours. */
const PROFILE = {
  name: 'Ralph Matthew M. Medina',
  shortName: 'Ralph Medina',
  avatar: 'avatar.webp',
  role: 'Student developer · Vibe coder',
  intro:
    'I build small web apps. Open one below and try it in this page. Nothing to install.',
  github: 'https://github.com/medinarmat03-afk',
  linkedin: 'https://www.linkedin.com/in/ralph-matthew-medina-5a89a63a6/',
  youtube: 'https://www.youtube.com/@ajhenrisse',
  email: 'medina.rmat03@gmail.com',
  phone: '0906 121 2376',
  phoneLink: '+639061212376',
}

type Project = {
  slug: string
  title: string
  description: string
  tags: string[]
  repo: string
  entry?: string
  accent: string
  year?: string
  download?: string
  thumbnail?: string
}
type Manifest = Project[]

function useProjects() {
  const [projects, setProjects] = useState<Manifest | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let live = true
    void (async () => {
      try {
        const response = await fetch('projects/projects.json')
        if (!response.ok) throw new Error('The project list did not load.')
        const list = (await response.json()) as Manifest
        if (live) setProjects(Array.isArray(list) ? list : [])
      } catch {
        if (live) setError('The project list did not load. Please reload the page.')
      }
    })()
    return () => {
      live = false
    }
  }, [])
  return { projects, error }
}

/** The open project is kept in the URL hash, so Back and reload still work. */
function useActiveProject(projects: Manifest | null) {
  const read = () => {
    const match = location.hash.match(/^#play=([a-z0-9-]+)$/)
    return match ? match[1] : null
  }
  const [slug, setSlug] = useState<string | null>(read)
  useEffect(() => {
    const onChange = () => setSlug(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  if (!projects) return { slug, active: null, play: () => {}, close: () => {} }
  return {
    slug,
    active: projects.find((project) => project.slug === slug) ?? null,
    play: (next: string) => {
      location.hash = `play=${next}`
      setSlug(next)
    },
    close: () => {
      history.pushState(null, '', location.pathname + location.search)
      setSlug(null)
    },
  }
}

function App() {
  const { projects, error } = useProjects()
  const player = useActiveProject(projects)

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="./">
          {PROFILE.shortName}
        </a>
        <nav className="topnav">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={PROFILE.youtube} target="_blank" rel="noreferrer">
            YouTube ↗
          </a>
        </nav>
      </header>

      {player.active ? (
        <Player project={player.active} onClose={player.close} />
      ) : (
        <>
          <section className="hero">
            <img
              className="avatar"
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={96}
              height={96}
            />
            <span className="eyebrow">{PROFILE.role}</span>
            <h1>{PROFILE.name}</h1>
            <p>{PROFILE.intro}</p>

            <div className="contacts" id="contact">
              <a className="contact" href={`mailto:${PROFILE.email}`}>
                <span>Gmail</span> {PROFILE.email}
              </a>
              <a className="contact" href={`tel:${PROFILE.phoneLink}`}>
                <span>Phone</span> {PROFILE.phone}
              </a>
              <a
                className="contact"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span>LinkedIn</span> Profile ↗
              </a>
              <a
                className="contact"
                href={PROFILE.youtube}
                target="_blank"
                rel="noreferrer"
              >
                <span>YouTube</span> Channel ↗
              </a>
            </div>
          </section>

          <section id="projects" className="projects" aria-labelledby="projects-title">
            <div className="section-head">
              <h2 id="projects-title">Projects</h2>
              {projects && <span>{projects.length} to try</span>}
            </div>

            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            {!projects && !error && <p className="muted">Loading projects…</p>}
            {projects && !projects.length && (
              <p className="muted">No projects yet.</p>
            )}

            <ul className="grid">
              {projects?.map((project) => (
                <li key={project.slug} className="card">
                  <div
                    className="thumb"
                    style={{ '--accent': project.accent } as React.CSSProperties}
                    aria-hidden="true"
                  >
                    {project.thumbnail ? (
                      <img src={project.thumbnail} alt="" loading="lazy" />
                    ) : (
                      <span>{project.title.slice(0, 1)}</span>
                    )}
                  </div>
                  <div className="card-body">
                    <div className="card-title">
                      <h3>{project.title}</h3>
                      {project.year && <time>{project.year}</time>}
                    </div>
                    <p>{project.description}</p>
                    <ul className="tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="card-actions">
                      {project.entry && (
                        <button onClick={() => player.play(project.slug)}>
                          Play
                        </button>
                      )}
                      {project.download && (
                        <a
                          className="button ghost"
                          href={project.download}
                          target="_blank"
                          rel="noreferrer"
                          download
                        >
                          Download
                        </a>
                      )}
                      <a
                        className="quiet-link"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Code ↗
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <footer className="foot">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> ·{' '}
              <a href={`tel:${PROFILE.phoneLink}`}>{PROFILE.phone}</a> ·{' '}
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>{' '}
              ·{' '}
              <a href={PROFILE.youtube} target="_blank" rel="noreferrer">
                YouTube
              </a>
            </span>
          </footer>
        </>
      )}
    </main>
  )
}

function Player({ project, onClose }: { project: Project; onClose: () => void }) {
  const src = project.entry ? `projects/${project.slug}/${project.entry}` : ''
  return (
    <section className="player" aria-labelledby="player-title">
      <div className="player-head">
        <div>
          <span className="eyebrow">Now playing</span>
          <h2 id="player-title">{project.title}</h2>
        </div>
        <div className="player-actions">
          <a className="quiet-link" href={src} target="_blank" rel="noreferrer">
            Open in new tab ↗
          </a>
          <button onClick={onClose}>Back to projects</button>
        </div>
      </div>
      <div className="frame-wrap">
        <iframe
          src={src}
          title={`${project.title} live preview`}
          loading="eager"
          allow="fullscreen; display-capture"
        />
      </div>
      <p className="muted small">
        {project.title} runs in your browser. Any data you add stays on this
        device.
      </p>
    </section>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
