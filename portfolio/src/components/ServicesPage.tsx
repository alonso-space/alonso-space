import {
  BASE_PRICE,
  separateServices,
  baseIncludes,
  highlights,
} from "../data/pricing";
import { formatPrice } from "../utils/quote";
import Footer from "./Footer";
import QuoteBuilder from "./QuoteBuilder";
import Reveal from "./Reveal";
import ScrollProgress from "./ScrollProgress";
import SectionHeading from "./SectionHeading";
import Starfield from "./Starfield";
import ThemeToggle from "./ThemeToggle";

export default function ServicesPage() {
  return (
    <div className="services-root">
      <Starfield />
      <header className="site-header fixed-top">
        <div className="header-inner">
          <a className="services-brand" href={import.meta.env.BASE_URL}>
            AlonsoSpace
          </a>
          <div className="services-actions">
            <a className="portfolio-link" href={import.meta.env.BASE_URL}>
              Portafolio
            </a>
            <ThemeToggle />
          </div>
        </div>
        <ScrollProgress />
      </header>
      <main className="container services-page">
        <section className="services-hero">
          <div className="hero-orb" aria-hidden="true" />
          <p className="hero-eyebrow">Sitios web a medida</p>
          <h1>Haz que tu negocio destaque en la web</h1>
          <p className="section-subtitle">
            Un sitio claro, rápido y pensado para que tus clientes te escriban.
            Desde {formatPrice(BASE_PRICE)}.
          </p>
          <a className="btn btn-outline-custom" href="#quote">
            Calcular mi sitio
          </a>
          <ul className="include-grid highlight-grid">
            {highlights.map((highlight) => (
              <li key={highlight.title}>
                <div className="include-card">
                  <strong>{highlight.title}</strong>
                  <p>{highlight.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHeading
            index="01"
            title="Qué incluye"
            subtitle="Todo esto viene en el precio base"
          />
          <ul className="include-grid">
            {baseIncludes.map((item, index) => (
              <li key={item.icon}>
                <Reveal delay={index * 60}>
                  <div className="include-card">
                    <span
                      className={`include-icon icon-${item.icon}`}
                      aria-hidden="true"
                    />
                    {item.text}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="section-subtitle">
            Se paga 50% al empezar y 50% antes de entregar.
          </p>
          <h3 className="separate-title">Servicios adicionales</h3>
          <p>Si los necesitas, los conversamos.</p>
          <ul className="include-grid">
            {separateServices.map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 60}>
                  <div className="include-card">{item}</div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
        <section id="quote">
          <SectionHeading
            index="02"
            title="Calcula tu sitio"
            subtitle="Un estimado al instante, sin compromiso"
          />
          <Reveal>
            <QuoteBuilder />
          </Reveal>
        </section>
        <Footer />
      </main>
    </div>
  );
}
