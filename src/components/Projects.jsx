import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import Reveal from './Reveal'
import { GitHubIcon, ExternalLinkIcon } from './Icons'

function ProjectCard({ project }) {
  const links = [
    ...(project.repos ?? []).map((repo) => ({ ...repo, Icon: GitHubIcon })),
    ...(project.demo ? [{ label: 'Voir le site', url: project.demo, Icon: ExternalLinkIcon }] : []),
  ]

  return (
    <article className="project-card">
      <div
        className="project-cover"
        style={project.image ? undefined : { background: project.gradient }}
      >
        {project.image ? (
          <img src={project.image} alt={`Aperçu du projet ${project.title}`} loading="lazy" />
        ) : (
          <span className="project-emoji" aria-hidden="true">
            {project.emoji}
          </span>
        )}
        {links.length > 0 && (
          <div className="project-cover-links">
            {links.map(({ label, url, Icon }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} — ${project.title}`}
              >
                <Icon width={17} height={17} /> {label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const featured = portfolio.projects.filter((p) => p.featured)
  const others = portfolio.projects.filter((p) => !p.featured)
  const visible = showAll ? portfolio.projects : featured

  return (
    <section id="projets" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">Mes réalisations</p>
          <h2 className="section-title">Projets</h2>
        </Reveal>

        <div className="projects-grid">
          {visible.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 120}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {others.length > 0 && (
          <Reveal className="projects-more">
            <button type="button" className="btn btn-ghost" onClick={() => setShowAll((s) => !s)}>
              {showAll ? 'Voir moins' : `Voir ${others.length} projet${others.length > 1 ? 's' : ''} de plus`}
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
