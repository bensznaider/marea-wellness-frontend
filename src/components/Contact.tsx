import { useState, useSyncExternalStore } from "react";
import type { SubmitEvent } from "react";
import { siteConfig } from "../config/siteConfig";
import { whatsappLink } from "../utils/links";

export default function Contact() {
  const { contact } = siteConfig;
  const mapSrc =
    contact.mapUrl ||
    `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`;
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [mapLoaded, setMapLoaded] = useState(false);
  // False in the prerendered HTML so the iframe's load event can't fire before hydration.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const update =
    (field: keyof typeof form) => (e: { target: { value: string } }) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const onSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const text = contact.form.whatsappTemplate
      .replace("{name}", form.name)
      .replace("{phone}", form.phone)
      .replace("{message}", form.message);
    window.open(whatsappLink(text), "_blank", "noreferrer");
  };

  return (
    <section id={contact.id} className="section">
      <div className="container">
        <header className="section__header">
          <h2>{contact.title}</h2>
          <p>{contact.subtitle}</p>
        </header>

        <div className="contact">
          <ul className="contact__info">
            <li>
              <strong>{contact.labels.whatsapp}</strong>
              <a href={whatsappLink("")} target="_blank" rel="noreferrer">
                +{contact.whatsapp}
              </a>
            </li>
            <li>
              <strong>{contact.labels.email}</strong>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <strong>{contact.labels.address}</strong>
              <span>{contact.address}</span>
            </li>
            <li>
              <strong>{contact.labels.instagram}</strong>
              <a
                href={`https://www.instagram.com/${contact.instagram}`}
                target="_blank"
                rel="noreferrer"
              >
                {contact.instagram}
              </a>
            </li>
          </ul>

          {contact.rightPanel === "map" ? (
            <div className="contact__map-wrap" aria-busy={!mapLoaded}>
              {!mapLoaded && (
                <div
                  className="contact__map-loading"
                  role="status"
                  aria-label="Cargando mapa"
                >
                  <span className="contact__map-spinner" />
                </div>
              )}
              {hydrated && (
                <iframe
                  className="contact__map"
                  src={mapSrc}
                  title={contact.address}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  onLoad={() => setMapLoaded(true)}
                />
              )}
            </div>
          ) : (
            <form className="contact__form" onSubmit={onSubmit}>
              <input
                required
                placeholder={contact.form.name}
                aria-label={contact.form.name}
                value={form.name}
                onChange={update("name")}
              />
              <input
                type="tel"
                placeholder={contact.form.phone}
                aria-label={contact.form.phone}
                value={form.phone}
                onChange={update("phone")}
              />
              <textarea
                required
                rows={4}
                placeholder={contact.form.message}
                aria-label={contact.form.message}
                value={form.message}
                onChange={update("message")}
              />
              <button type="submit" className="btn">
                {contact.form.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
