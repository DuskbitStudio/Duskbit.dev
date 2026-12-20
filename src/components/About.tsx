import { people } from '../content/people'
import { Arrow } from './Icons'
import { Section } from './Section'
import './About.css'

export function About() {
  return (
    <Section id="about" index={2} title="关于我们" en="About">
      <div className="about-layout">
        <div className="about-story">
          <p className="history">
            <a href="https://feedra.org" rel="noopener noreferrer">Feedra</a>
            <Arrow size={40} />
            Duskbit
          </p>
          <p>
            暮点工作室的前身是独立软件项目 <a href="https://feedra.org" rel="noopener noreferrer">Feedra</a>。
            如今，我们专注于开发和长期维护日常使用的软件工具。
          </p>
        </div>
        <div className="people" aria-label="工作室成员">
          <p className="eyebrow mono">工作室成员</p>
          {people.map(person => (
            <div className="person" key={person.name}>
              <h3>{person.name} {person.role && <small>{person.role}</small>}</h3>
              <div className="person-links">
                {person.links.map(link => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} · ${link.label}`}
                  >
                    {link.label} <Arrow angle={-45} size={17} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
