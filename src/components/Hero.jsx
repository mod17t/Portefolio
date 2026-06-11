import { portfolio } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import {
  GitHubIcon,
  CodewarsIcon,
  LinkedInIcon,
  TwitterIcon,
  MailIcon,
  ArrowDownIcon,
  MapPinIcon,
} from './Icons'

export default function Hero() {
  const typed = useTypewriter(portfolio.roles)

  return (
    <section id="accueil" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        {portfolio.availability && (
          <p className="hero-greeting">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              {portfolio.availability}
            </span>
          </p>
        )}

        <h1 className="hero-title">
          Bonjour, je suis <span className="gradient-text">{portfolio.name}</span>
        </h1>

        <p className="hero-typed" aria-label={portfolio.role}>
          {typed}
          <span className="hero-cursor" aria-hidden="true">
            |
          </span>
        </p>

        <p className="hero-tagline">{portfolio.tagline}</p>

        <p className="hero-location">
          <MapPinIcon width={16} height={16} /> {portfolio.location}
        </p>

        <div className="hero-actions">
          <a href="#projets" className="btn btn-primary">
            Voir mes projets
          </a>
          <a href="#contact" className="btn btn-ghost">
            Me contacter
          </a>
        </div>

        <div className="hero-socials">
          {portfolio.socials.github && (
            <a href={portfolio.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
          )}
          {portfolio.socials.codewars && (
            <a
              href={portfolio.socials.codewars}
              target="_blank"
              rel="noreferrer"
              aria-label="Codewars"
            >
              <CodewarsIcon />
            </a>
          )}
          {portfolio.socials.linkedin && (
            <a
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          )}
          {portfolio.socials.twitter && (
            <a
              href={portfolio.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter / X"
            >
              <TwitterIcon />
            </a>
          )}
          <a href={`mailto:${portfolio.email}`} aria-label="Email">
            <MailIcon />
          </a>
        </div>
      </div>

      <a href="#a-propos" className="hero-scroll" aria-label="Défiler vers la section suivante">
        <ArrowDownIcon />
      </a>
    </section>
  )
}
