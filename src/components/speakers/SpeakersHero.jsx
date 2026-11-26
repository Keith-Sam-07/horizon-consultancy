import { ArrowDownRight } from 'lucide-react';
import { speakersPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import Enso from '../common/Enso';
import { SectionLabel } from '../common/Typography';

export default function SpeakersHero() {
  const { hero, speakers } = speakersPage;
  const [ref, revealed] = useReveal({ immediate: true });

  return (
    <section
      id="speakers-hero"
      ref={ref}
      className={`speakers-hero texture ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="speakers-hero-title"
    >
      <Enso className="speakers-hero__bg-enso" strokeScale={0.75} />

      <div className="container">
        <div className="speakers-hero__top">
          <div className="speakers-hero__copy">
            <SectionLabel>{hero.label}</SectionLabel>
            <h1 id="speakers-hero-title" className="speakers-hero__title">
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
            <p className="body-text speakers-hero__text">{hero.text}</p>
          </div>

          <figure className="speakers-hero__note" aria-label={hero.handwritten.join(' ')}>
            <Enso className="speakers-hero__enso" strokeScale={0.9} />
            <figcaption className="handwritten" aria-hidden="true">
              {hero.handwritten.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <svg className="speakers-hero__underline" viewBox="0 0 60 8" aria-hidden="true">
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

        <nav className="speakers-roster" aria-label="Jump to speaker">
          <ul className="speakers-roster__list">
            {speakers.map((s) => (
              <li key={s.id} className="speakers-roster__item">
                <a href={`#${s.id}`} className="speakers-roster__link">
                  <span className="speakers-roster__head">
                    <span className="speakers-roster__num">{s.num}</span>
                    <ArrowDownRight
                      className="speakers-roster__arrow"
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="speakers-roster__name">{s.name}</span>
                  <span className="speakers-roster__meta">{s.shortLabel}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
