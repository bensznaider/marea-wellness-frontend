import { siteConfig } from "../config/siteConfig";
import { whatsappLink } from "../utils/links";
import Picture from "./Picture";

export default function Areas() {
  const { activities, schedule, contact } = siteConfig;
  return (
    <section id={activities.id} className="section areas__inner">
      <div className="container">
        <header className="section__header">
          <p className="eyebrow">{activities.eyebrow}</p>
          <h2>{activities.title}</h2>
          <p>{activities.subtitle}</p>
        </header>

        <div className="cards cards--wide">
          {activities.list.map((item) => (
            <article key={item.name} className="card">
              <Picture
                className="card__image"
                src={item.image}
                alt={item.name}
              />
              <div className="card__body">
                <span className="tag">{item.tags.join(" / ")}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a
                  className="btn btn--small"
                  href={whatsappLink(
                    contact.bookMessage.replace("{activity}", item.name),
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activities.bookButtonText}
                </a>
              </div>
            </article>
          ))}
        </div>

        {schedule.enabled && (
          <div className="schedule">
            <h3>{schedule.title}</h3>
            <p>{schedule.message}</p>
            <ul>
              {schedule.items.map((s) => (
                <li key={`${s.day}-${s.time}-${s.activity}`}>
                  <span className="schedule__day">{s.day}</span>
                  <span className="schedule__time">{s.time}</span>
                  <span className="schedule__activity">{s.activity}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
