import { Link } from "react-router";
import { siteConfig } from "../config/siteConfig";

export default function NotFound() {
  const { notFound } = siteConfig;

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <header className="section__header">
            <h1>{notFound.title}</h1>
            <p>{notFound.message}</p>
          </header>
          <Link className="btn" to="/">
            {notFound.linkText}
          </Link>
        </div>
      </section>
    </div>
  );
}
