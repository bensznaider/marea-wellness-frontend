import { siteConfig } from '../config/siteConfig'
import Picture from './Picture'

export default function About() {
  const { about } = siteConfig
  return (
    <section id={about.id} className="section">
      <div className="container about__grid">
        <div className="about__content">
          <h1>{about.title}</h1>
          <div className="box">
            <p className="about__subtitle">{about.subtitle}</p>
            <ul className="about__highlights">
              {about.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <a className="btn" href={about.buttonHref}>
              {about.buttonText}
            </a>
          </div>
        </div>
        <Picture className="about__image" src={about.image} alt={about.title} />
      </div>
    </section>
  )
}
