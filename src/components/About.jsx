import { portfolio } from '../data/portfolio'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="a-propos" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">Qui suis-je ?</p>
          <h2 className="section-title">À propos</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-visual" delay={100}>
            <div className="about-avatar">
              <span>{portfolio.initials}</span>
              {/* 👉 Remplacez l'avatar par votre photo :
                  <img src={photo} alt="Portrait de ..." /> */}
            </div>
          </Reveal>

          <Reveal className="about-text" delay={200}>
            {portfolio.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
        </div>

        <div className="about-stats">
          {portfolio.about.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 120}>
              <div className="stat-card">
                <span className="stat-value gradient-text">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
