import Window from '../../components/ui/Window/Window'
import './Hero.css'

const Hero = () => {
  return (
    <section id="hero" className="heroSection">
      <Window title="Presentación" className="heroWindow" bodyClassName="heroContent">
        <p className="heroSubtitle">Full-Stack Developer</p>
        <h1>Hola, soy Alejandro Salado Sánchez</h1>
        <p className="heroDescription">
          De la fotografía y el modelado 3D al desarrollo web. Construyo aplicaciones
          Full-Stack con interfaces responsive, APIs REST y bases de datos, aprendiendo
          y mejorando cada día.
        </p>
        <div className="heroActions">
          <a href="#projects" className="heroButton heroButtonPrimary">Ver proyectos</a>
          <a href="#contact" className="heroButton">Contactar</a>
        </div>
      </Window>
    </section>
  )
}

export default Hero
