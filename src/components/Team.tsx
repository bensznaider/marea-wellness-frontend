import { siteConfig } from "../config/siteConfig";
import Picture from "./Picture";

export default function Team() {
  const { team } = siteConfig;
  return (
    <section id={team.id} className="section section--tinted">
      <div className="container">
        <header className="section__header">
          <h2>{team.title}</h2>
        </header>
        <div className="team">
          {team.members.map((member) => (
            <article key={member.name} className="card card--member">
              <Picture
                className="card__avatar"
                src={member.image}
                alt={member.name}
              />
              <h3>{member.name}</h3>
              <span className="tag">{member.role}</span>
              <p>{member.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
