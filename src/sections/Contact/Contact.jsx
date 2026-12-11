import Window from '../../components/ui/Window/Window'
import { CONTACT_LINKS } from '../../data/contact'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contactSection">
      <h2>Contacto</h2>

      <Window title="Contacto" className="contactWindow" bodyClassName="contactWindowBody">
        <p className="contactIntro">
          ¿Tienes un proyecto en mente o buscas incorporar a alguien al equipo? Hablemos.
        </p>

        <ul className="contactLinks">
          {CONTACT_LINKS.map(({ label, detail, href, icon, external }) => (
            <li key={href}>
              <a
                href={href}
                className="contactLink"
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <span className="contactIcon">
                  <img src={icon} alt="" className="iconSmall" />
                </span>
                <span className="contactText">
                  <span className="contactLabel">{label}</span>
                  <span className="contactDetail">{detail}</span>
                </span>
                <span className="contactArrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </Window>
    </section>
  )
}

export default Contact
