import { siteConfig } from "../config/siteConfig";

export default function Approach() {
  const { approach } = siteConfig;
  return (
    <section id={approach.id} className="section section--tinted">
      <div className="container">
        <header className="section__header">
          <h2>{approach.title}</h2>
          <p>{approach.subtitle}</p>
        </header>
        <div className="cards">
          {approach.concepts.map((concept) => (
            <article key={concept.name} className="card card--concept">
              <h3>{concept.name}</h3>
              <p>{concept.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
