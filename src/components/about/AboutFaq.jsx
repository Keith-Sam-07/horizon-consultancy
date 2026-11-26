import { useId, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { aboutPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { Lines, SectionLabel } from '../common/Typography';

export default function AboutFaq({ onBookClick }) {
  const { faq } = aboutPage;
  const [openIndex, setOpenIndex] = useState(0);
  const [ref, revealed] = useReveal({ threshold: 0.08 });
  const baseId = useId();

  const toggle = (idx) => setOpenIndex((curr) => (curr === idx ? null : idx));

  return (
    <section id="faq" className={`faq texture ${revealed ? 'is-revealed' : ''}`} ref={ref} aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__intro">
          <SectionLabel>{faq.label}</SectionLabel>
          <h2 id="faq-title" className="h2 faq__title">
            <Lines lines={faq.headingLines} />
          </h2>
          <p className="body-text faq__text">{faq.text}</p>
          <button type="button" className="arrow-link arrow-link--small faq__cta" onClick={onBookClick}>
            <span className="arrow-link__text">{faq.ctaLabel}</span>
            <ArrowRight className="arrow-link__icon" size={16} strokeWidth={1.4} aria-hidden="true" />
          </button>
        </div>

        <ul className="faq__list">
          {faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            const btnId = `${baseId}-btn-${i}`;
            const panelId = `${baseId}-panel-${i}`;

            return (
              <li key={item.question} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  id={btnId}
                  type="button"
                  className="faq__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                >
                  <span className="faq__question">{item.question}</span>
                  <span className="faq__icon" aria-hidden="true">
                    <Plus size={14} strokeWidth={1.6} />
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq__panel"
                  aria-hidden={!isOpen}
                >
                  <div className="faq__answer-wrap">
                    <p className="faq__answer">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
