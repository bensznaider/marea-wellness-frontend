import { useRef } from "react";
import { whatsappLink } from "../../utils/links";
import Picture from "./Picture";
import type { CardItem } from "../../config/types";
import { InstagramIcon, FacebookIcon, LinkedInIcon } from "./Icons";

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
        {item.extendedDescription && (
          <>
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
            >
              <div className="card__dialog-content">
                <h3>{item.name}</h3>
                <p>{item.extendedDescription}</p>
                <button
                  className="card__dialog-close"
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                >
                  Cerrar
                </button>
              </div>
            </dialog>
          </>
        )}
        {item.image && (
          <Picture
            className="card__avatar"
            src={item.image}
            alt={item.altText ?? ""}
          />
        )}
        <h3>{item.name}</h3>
        {item.tags && item.tags.length > 0 && (
          <span className="tag">{item.tags.join(" / ")}</span>
        )}
        {item.description && <p>{item.description}</p>}
        {item.socialMedia &&
          Object.entries(item.socialMedia).map(([key, value]) => (
            <a
              key={key}
              className="card__socialmedia"
              href={`https://www.${key}.com/${value}`}
              target="_blank"
              rel="noreferrer"
            >
              {key === "instagram" && <InstagramIcon />}
              {key === "facebook" && <FacebookIcon />}
              {key === "linkedin" && <LinkedInIcon />} {value}
            </a>
          ))}
      </article>
    );
  }

  // Default card variant ("image")
  return (
    <article key={item.name} className="card card--image">
      {item.image && (
        <Picture
          className="card__image"
          src={item.image}
          alt={item.altText ?? ""}
        />
      )}
      <div className="card__body">
        {item.tags && item.tags.length > 0 && (
          <span className="tag">{item.tags.join(" / ")}</span>
        )}
        {item.specialTags && item.specialTags.length > 0 && (
          <span className="special-tag">{item.specialTags?.join(" / ")}</span>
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
