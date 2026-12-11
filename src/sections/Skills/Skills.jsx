import { SKILL_GROUPS } from '../../data/skills'
import AiTerminal from './AiTerminal/AiTerminal'
import './Skills.css'

const Skills = () => {
  return (
    <section id="skills" className="skillsSection">
      <h2>Skills</h2>
      <div className="skillsGroups">
        {SKILL_GROUPS.map(({ category, items, wide }) => (
          <article key={category} className={`skillGroup ${wide ? 'wide' : ''}`}>
            <h3>{category}</h3>
            <ul className="skillsGrid">
              {items.map((skill) => (
                <li key={skill} className="skillBadge">{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <AiTerminal />
    </section>
  )
}

export default Skills
