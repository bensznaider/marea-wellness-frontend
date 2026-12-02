import type { CardItem, DefaultSectionConfig } from "../config/types";
import { whatsappLink } from "../utils/links";
import Picture from "./Picture";
import Schedule from "./Schedule";

const gridClass = {
  concept: "cards",
  image: "cards cards--wide",
  member: "team",
} as const;

export default function DefaultSection({
  id,
  eyebrow,
  title,
  subtitle,
  cardVariant,
  items,
  cta,
  schedule,
  background = "default",
}: DefaultSectionConfig) {
  const renderCard = (item: CardItem) => {
    if (cardVariant === "concept") {
      return (
        <article key={item.name} className="card card--concept">
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </article>
      );
    }

    if (cardVariant === "member") {
      return (
        <article key={item.name} className="card card--member">
          {item.image && (
            <Picture
              className="card__avatar"
              src={item.image}
              alt={item.name}
            />
          )}
          <h3>{item.name}</h3>
          {item.role && <span className="tag">{item.role}</span>}
          <p>{item.description}</p>
        </article>
      );
    }

    // Default card variant (image)
    return (
      <article key={item.name} className="card card--image">
        {item.image && (
          <Picture className="card__image" src={item.image} alt={item.name} />
        )}
        <div className="card__body">
          {item.tags && item.tags.length > 0 && (
            <span className="tag">{item.tags.join(" / ")}</span>
          )}
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          {cta && (
            <a
              className="btn btn--small"
              href={whatsappLink(
                cta.whatsappMessage.replace("{name}", item.name),
              )}
              target="_blank"
              rel="noreferrer"
            >
              {cta.text}
            </a>
          )}
        </div>
      </article>
    );
  };

  return (
    <section id={id} className={`section section--${background}`}>
      <div className="container">
        <header className="section__header">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </header>

        <div className={gridClass[cardVariant]}>{items.map(renderCard)}</div>

        {schedule?.enabled && <Schedule {...schedule} />}
      </div>
    </section>
  );
}
