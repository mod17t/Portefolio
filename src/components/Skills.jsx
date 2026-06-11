import { portfolio } from '../data/portfolio'
import Reveal from './Reveal'
import { LayoutIcon, ServerIcon, ToolIcon } from './Icons'

const categoryIcons = {
  layout: LayoutIcon,
  server: ServerIcon,
  tool: ToolIcon,
}

export default function Skills() {
  return (
    <section id="competences" className="section section-alt">
      <div className="container">
        <Reveal>
          <p className="section-kicker">Ce que je sais faire</p>
          <h2 className="section-title">Compétences</h2>
        </Reveal>

        <div className="skills-grid">
          {portfolio.skills.map((group, i) => {
            const Icon = categoryIcons[group.icon] || categoryIcons.layout
            return (
              <Reveal key={group.category} delay={i * 120}>
                <article className="skill-card">
                  <header className="skill-card-header">
                    <span className="skill-card-icon">
                      <Icon />
                    </span>
                    <h3>{group.category}</h3>
                  </header>
                  <ul className="skill-chips">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
