import { ArrowRight } from 'lucide-react';
import { finalCta } from '../data/content';
import { SectionLabel } from './common/Typography';

export default function FinalCTA({ onBookClick }) {
  return (
    <section id="contact" className="cta" aria-labelledby="cta-title">
      <img className="cta__stones" src={finalCta.image} alt="" aria-hidden="true" loading="lazy" />
      <div className="cta__inner container">
        <div className="cta__copy">
          <SectionLabel>{finalCta.label}</SectionLabel>
          <h2 id="cta-title" className="cta__title">{finalCta.heading}</h2>
          <p className="cta__text">{finalCta.text}</p>
        </div>
        <button type="button" className="btn btn--olive" onClick={onBookClick}>
          {finalCta.cta.label}
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
