import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, X } from 'lucide-react';
import { booking, site, talks, topicsPage } from '../data/content';
import Enso from './common/Enso';
import { SectionLabel } from './common/Typography';

const talkOptions = [
  ...topicsPage.tracks.map((t) => t.bookingTopic),
  ...talks.items.map((t) => t.titleLines.join(' ')),
  'General Speaking Engagement',
];

function BookingContent({ initialTopic, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [topic, setTopic] = useState(initialTopic || 'General Speaking Engagement');
  const [eventType, setEventType] = useState(booking.eventTypes[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Speaking Enquiry: ${topic} — ${organisation || name}`,
  )}&body=${encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      `Organisation: ${organisation}`,
      `Topic / Focus Area: ${topic}`,
      `Event Format: ${eventType}`,
      message ? `\nEvent Details:\n${message}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="site-modal__inner">
      <button type="button" className="site-modal__close" onClick={onClose} aria-label="Close booking form">
        <X size={19} strokeWidth={1.5} />
      </button>

      {submitted ? (
        <div className="booking-modal__confirm">
          <Enso className="booking-modal__enso" strokeScale={0.9} />
          <SectionLabel>Enquiry Ready</SectionLabel>
          <h2 id="booking-modal-title" className="h2 site-modal__title">
            Thank you, {name.trim() || 'friend'}.
          </h2>
          <p className="body-text booking-modal__lead">
            Your enquiry for <strong>{topic}</strong> ({eventType}) is prepared. Send it directly via your email
            client or reach our collective at{' '}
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
            <button type="button" className="btn btn--outline" onClick={copyEmail}>
              {copied ? <Check size={15} strokeWidth={1.6} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.5} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy Email'}
            </button>
          </div>
          <button type="button" className="booking-modal__edit" onClick={() => { setSubmitted(false); setCopied(false); }}>
            Edit details
          </button>
        </div>
      ) : (
        <div className="booking-modal__body">
          <SectionLabel>{booking.label}</SectionLabel>
          <h2 id="booking-modal-title" className="h2 site-modal__title">
            {booking.heading}
          </h2>
          <p className="body-text booking-modal__lead">{booking.subtitle}</p>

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
                <span className="field__label">Organisation *</span>
                <input
                  type="text"
                  required
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Company or institution"
                  autoComplete="organization"
                />
              </label>
              <label className="field">
                <span className="field__label">Event Type</span>
                <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
                  {booking.eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field">
              <span className="field__label">Topic / Focus Area</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                {talkOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field__label">Message / Event Details</span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Approximate dates, audience size, or goals for the session..."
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
  );
}

export default function BookingModal({ open, onClose, initialTopic = '', sessionKey = 0 }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="site-modal booking-modal texture"
      aria-labelledby="booking-modal-title"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <BookingContent key={sessionKey} initialTopic={initialTopic} onClose={onClose} />
    </dialog>
  );
}
