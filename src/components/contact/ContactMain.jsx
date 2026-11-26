import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { booking, contactPage, site, talks, topicsPage } from '../../data/content';
import Enso from '../common/Enso';
import { SectionLabel } from '../common/Typography';

const talkOptions = [
  ...topicsPage.tracks.map((t) => t.bookingTopic),
  ...talks.items.map((t) => t.titleLines.join(' ')),
  'General Speaking Engagement',
];

export default function ContactMain() {
  const { details, form } = contactPage;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [audience, setAudience] = useState(form.audiences[0]);
  const [topic, setTopic] = useState(talkOptions[0]);
  const [eventType, setEventType] = useState(booking.eventTypes[0]);
  const [datesAndSize, setDatesAndSize] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  const copyText = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
    } catch {
      setCopiedKey('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Programme Enquiry: ${audience} — ${organisation || name}`,
  )}&body=${encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      `Organisation / Institution: ${organisation}`,
      `Audience Category: ${audience}`,
      `Programme / Topic: ${topic}`,
      `Event Format: ${eventType}`,
      datesAndSize ? `Preferred Dates / Audience Size: ${datesAndSize}` : '',
      message ? `\nEvent Details:\n${message}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  )}`;

  return (
    <section className="contact-main texture" aria-labelledby="contact-form-title">
      <div className="container contact-main__grid">
        <aside className="contact-main__aside">
          <div className="contact-info-block">
            <p className="contact-info-block__subhead">
              <Phone size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>Direct Phone Lines</span>
            </p>
            <ul className="contact-phones">
              {details.phones.map((item) => (
                <li key={item.tel} className="contact-phone-row">
                  <a href={`tel:${item.tel}`} className="contact-phone-row__num">
                    {item.display}
                  </a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyText(item.display, item.tel)}
                    aria-label={`Copy phone number ${item.display}`}
                  >
                    {copiedKey === item.tel ? (
                      <Check size={14} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>{copiedKey === item.tel ? 'Copied' : 'Copy'}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-info-block">
            <p className="contact-info-block__subhead">
              <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>Office Address</span>
            </p>
            <p className="contact-address">{details.address}</p>
            <p className="contact-info-block__note">{details.addressNote}</p>
            <p className="contact-info-block__hours">{details.hours}</p>
            <a href="#office-location" className="contact-map-link">
              View map &amp; directions
            </a>
          </div>

          <div className="contact-info-block">
            <p className="contact-info-block__subhead">What Happens Next</p>
            <ol className="contact-next">
              {details.nextSteps.map((step) => (
                <li key={step.num} className="contact-next__item">
                  <span className="contact-next__num">{step.num}</span>
                  <span className="contact-next__text">{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="contact-main__form-wrap">
          <div className="contact-form-card texture">
            {submitted ? (
              <div className="booking-modal__confirm">
                <Enso className="booking-modal__enso" strokeScale={0.9} />
                <SectionLabel>Enquiry Ready</SectionLabel>
                <h2 id="contact-form-title" className="h2 site-modal__title">
                  Thank you, {name.trim() || 'friend'}.
                </h2>
                <p className="body-text booking-modal__lead">
                  Your enquiry for <strong>{topic}</strong> ({audience} · {eventType}) is prepared. Send it
                  directly via your email app or reach our Bhopal office by phone or at{' '}
                  <a className="booking-modal__inline-mail" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </p>
                <div className="booking-modal__confirm-actions">
                  <a href={mailtoHref} className="btn btn--dark">
                    Open in Email App
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => copyText(site.email, 'confirm-email')}
                  >
                    {copiedKey === 'confirm-email' ? (
                      <Check size={15} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    {copiedKey === 'confirm-email' ? 'Copied' : 'Copy Email'}
                  </button>
                </div>
                <button
                  type="button"
                  className="booking-modal__edit"
                  onClick={() => {
                    setSubmitted(false);
                    setCopiedKey('');
                  }}
                >
                  Edit details
                </button>
              </div>
            ) : (
              <div>
                <SectionLabel>{form.label}</SectionLabel>
                <h2 id="contact-form-title" className="h2 site-modal__title">
                  {form.heading}
                </h2>
                <p className="body-text booking-modal__lead">{form.subtitle}</p>

                <form className="booking-form" onSubmit={handleSubmit}>
                  <div className="booking-form__row">
                    <label className="field">
                      <span className="field__label">Full Name *</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                      />
                    </label>
                    <label className="field">
                      <span className="field__label">Work Email *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@organisation.com"
                        autoComplete="email"
                      />
                    </label>
                  </div>

                  <div className="booking-form__row">
                    <label className="field">
                      <span className="field__label">Phone Number</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        autoComplete="tel"
                      />
                    </label>
                    <label className="field">
                      <span className="field__label">Organisation / Institution *</span>
                      <input
                        type="text"
                        required
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        placeholder="Department, company, or university"
                        autoComplete="organization"
                      />
                    </label>
                  </div>

                  <div className="booking-form__row">
                    <label className="field">
                      <span className="field__label">Audience Category</span>
                      <select value={audience} onChange={(e) => setAudience(e.target.value)}>
                        {form.audiences.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span className="field__label">Programme / Topic</span>
                      <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                        {talkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="booking-form__row">
                    <label className="field">
                      <span className="field__label">Event Format</span>
                      <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
                        {booking.eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span className="field__label">Preferred Dates / Cohort Size</span>
                      <input
                        type="text"
                        value={datesAndSize}
                        onChange={(e) => setDatesAndSize(e.target.value)}
                        placeholder="e.g. Next month · 80 participants"
                      />
                    </label>
                  </div>

                  <label className="field">
                    <span className="field__label">Message / Event Details</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals for the session, location (Bhopal, pan-India, or online), or any specific focus areas..."
                    />
                  </label>

                  <div className="booking-form__footer">
                    <p className="booking-form__direct">
                      <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>Prefer email? </span>
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                    </p>
                    <button type="submit" className="btn btn--dark">
                      Send Enquiry
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
