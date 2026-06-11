import { portfolio } from '../data/portfolio'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="parcours" className="section section-alt">
      <div className="container">
        <Reveal>
          <p className="section-kicker">Mon chemin</p>
          <h2 className="section-title">Parcours</h2>
        </Reveal>

        <ol className="timeline">
          {portfolio.experience.map((item, i) => (
            <Reveal key={`${item.company}-${item.period}`} delay={i * 120}>
              <li className="timeline-item">
                <div className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
