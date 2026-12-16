import { useRef } from "react";
import { whatsappLink } from "../../utils/links";
import Picture from "./Picture";
import type { CardItem } from "../../config/types";

export const Card = ({
  item,
  cardVariant,
  cta,
}: {
  item: CardItem;
  cardVariant: string;
  cta?: { text: string; whatsappMessage: string };
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (!item) return null;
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
        <button
          className="card__more"
          type="button"
          aria-label={`More about ${item.name}`}
          onClick={() => dialogRef.current?.showModal()}
        >
          +
        </button>
        <dialog
          ref={dialogRef}
          className="card__dialog"
          aria-label={`More about ${item.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget)
              dialogRef.current?.close();
          }}
        />
        {item.image && (
          <Picture className="card__avatar" src={item.image} alt={item.name} />
        )}
        <h3>{item.name}</h3>
        {item.role && <span className="tag">{item.role}</span>}
        <p>{item.description}</p>
      </article>
    );
  }

  // Default card variant ("image")
  return (
    <article key={item.name} className="card card--image">
      {item.image && (
        <Picture className="card__image" src={item.image} alt={item.name} />
      )}
      <div className="card__body">
        {item.tags && item.tags.length > 0 && (
          <span className="tag">{item.tags.join(" / ")}</span>
        )}
        {item.specialTag && <span className="special-tag">{item.specialTag}</span>}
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
