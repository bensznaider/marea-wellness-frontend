import { businessConfig } from "../config/businessConfig";
import { siteConfig } from "../config/siteConfig";
import { asset } from "../utils/assets";

export default function Hero() {
  const { hero } = siteConfig;
  // Use an alternative logo if available, otherwise use the default logo
  const logo = asset(businessConfig.altLogo || businessConfig.logo);
  const background = asset(hero.image);

  return (
    <section id={hero.id} className="hero">
      {background ? (
        <img
          className="hero__backdrop"
          src={background}
          alt={hero.altText}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      ) : (
        <div className="hero__backdrop" aria-hidden="true" />
      )}
      <div className="container hero__inner">
        <header className="hero__brand">
          {logo && (
            <img
              className="hero__logo"
              src={logo}
              alt={`${businessConfig.name} logo`}
            />
          )}
          <h1 className="hero__name">{businessConfig.name}</h1>
          <p className="hero__tagline">{businessConfig.tagline}</p>
        </header>
      </div>
    </section>
  );
}
