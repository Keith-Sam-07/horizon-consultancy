import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { contactPage } from '../../data/content';
import Enso from '../common/Enso';
import { SectionLabel } from '../common/Typography';

export default function ContactLocationBand() {
  const { location, details } = contactPage;

  return (
    <section id="office-location" className="contact-location" aria-labelledby="location-title">
      <Enso className="contact-location__enso" strokeScale={0.85} />

      <div className="container contact-location__grid">
        <div className="contact-location__copy">
          <SectionLabel>{location.label}</SectionLabel>
          <h2 id="location-title" className="h2 contact-location__title">
            {location.heading}
          </h2>
          <p className="contact-location__text">{location.text}</p>

          <dl className="contact-location__meta">
            <div className="contact-location__row">
              <dt>
                <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>Address</span>
              </dt>
              <dd>{details.address}</dd>
            </div>
            <div className="contact-location__row">
              <dt>
                <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>Contact</span>
              </dt>
              <dd>
                {details.phones.map((phone, idx) => (
                  <span key={phone.tel}>
                    <a href={`tel:${phone.tel}`} className="contact-location__tel">
                      {phone.display}
                    </a>
                    {idx < details.phones.length - 1 && ' | '}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <a
            href={details.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--light contact-location__cta"
          >
            {location.mapCta}
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-location__map">
          <iframe
            title="Horizon Consulting & Training — Sector A, 205, Shahpura, Bhopal (M.P.)"
            src={details.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
