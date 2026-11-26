import { ArrowDownRight, Mail, MapPin, Phone } from 'lucide-react';
import { contactPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import Enso from '../common/Enso';
import { SectionLabel } from '../common/Typography';

export default function ContactHero() {
  const { hero, details } = contactPage;
  const [ref, revealed] = useReveal({ immediate: true });

  return (
    <section
      id="contact-hero"
      ref={ref}
      className={`contact-hero texture ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="contact-hero-title"
    >
      <Enso className="contact-hero__bg-enso" strokeScale={0.75} />

      <div className="container">
        <div className="contact-hero__top">
          <div className="contact-hero__copy">
            <SectionLabel>{hero.label}</SectionLabel>
            <h1 id="contact-hero-title" className="contact-hero__title">
              {hero.headingLines.map((line) => (
                <span className="line" key={line.text || line.emphasis}>
                  {line.emphasis ? (
                    <>
                      <em>{line.emphasis}</em>
                      {line.suffix}
                    </>
                  ) : (
                    line.text
                  )}
                </span>
              ))}
            </h1>
            <p className="body-text contact-hero__text">{hero.text}</p>
          </div>

          <figure className="contact-hero__note" aria-label={hero.handwritten.join(' ')}>
            <Enso className="contact-hero__enso" strokeScale={0.9} />
            <figcaption className="handwritten" aria-hidden="true">
              {hero.handwritten.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <svg className="contact-hero__underline" viewBox="0 0 60 8" aria-hidden="true">
                <path
                  d="M2 6 C 18 2, 38 1.5, 58 2.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </figcaption>
          </figure>
        </div>

        <div className="contact-strip" aria-label="Direct contact channels">
          <ul className="contact-strip__list">
            <li className="contact-strip__item">
              <div className="contact-strip__head">
                <span className="contact-strip__label">Call Us</span>
                <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="contact-strip__phones">
                {details.phones.map((phone, idx) => (
                  <span key={phone.tel}>
                    <a href={`tel:${phone.tel}`} className="contact-strip__phone-link">
                      {phone.display}
                    </a>
                    {idx < details.phones.length - 1 && (
                      <span className="contact-strip__sep" aria-hidden="true">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <p className="contact-strip__meta">{details.hours}</p>
            </li>

            <li className="contact-strip__item">
              <div className="contact-strip__head">
                <span className="contact-strip__label">Office Location</span>
                <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <a href="#office-location" className="contact-strip__value contact-strip__anchor">
                <span>{details.address}</span>
                <ArrowDownRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <p className="contact-strip__meta">Bhopal, Madhya Pradesh · Pan-India Sessions</p>
            </li>

            <li className="contact-strip__item">
              <div className="contact-strip__head">
                <span className="contact-strip__label">Write to Us</span>
                <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <a href={`mailto:${details.email}`} className="contact-strip__value">
                {details.email}
              </a>
              <p className="contact-strip__meta">Typical response within one business day</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
