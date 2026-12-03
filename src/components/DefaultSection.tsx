import type { DefaultSectionConfig } from "../config/types";
import Schedule from "./Schedule";
import { Card } from "./ui/Card";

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
  return (
    <section id={id} className={`section section--${background}`}>
      <div className="container">
        <header className="section__header">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </header>

        <div className={gridClass[cardVariant]}>
          {items.map((item) => (
            <Card
              key={item.name}
              item={item}
              cardVariant={cardVariant}
              cta={cta}
            />
          ))}
        </div>

        {schedule?.enabled && <Schedule {...schedule} />}
      </div>
    </section>
  );
}
