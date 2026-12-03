import type { SplitSectionConfig } from "../config/types";
import Picture from "./ui/Picture";

export default function SplitSection({
  id,
  eyebrow,
  title,
  subtitle,
  highlights,
  image,
  imagePosition = "right",
  button,
  background = "default",
}: SplitSectionConfig) {
  return (
    <section id={id} className={`section section--${background}`}>
      <div
        className={`container split ${imagePosition === "left" ? "split--reverse" : ""}`}
      >
        <div className="split__content">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          <div className="box">
            <p className="split__subtitle">{subtitle}</p>
            <ul className="split__highlights">
              {highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {button && (
              <a className="btn" href={button.href}>
                {button.text}
              </a>
            )}
          </div>
        </div>
        <Picture className="split__image" src={image} alt={title} />
      </div>
    </section>
  );
}
