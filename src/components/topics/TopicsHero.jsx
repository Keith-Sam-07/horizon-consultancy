import { ArrowDownRight } from 'lucide-react';
import { topicsPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import Enso from '../common/Enso';
import { SectionLabel } from '../common/Typography';

export default function TopicsHero() {
  const { hero, tracks } = topicsPage;
  const [ref, revealed] = useReveal({ immediate: true });

  return (
    <section
      id="topics-hero"
      ref={ref}
      className={`topics-hero texture ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="topics-hero-title"
    >
      <Enso className="topics-hero__bg-enso" strokeScale={0.75} />

      <div className="container">
        <div className="topics-hero__top">
          <div className="topics-hero__copy">
            <SectionLabel>{hero.label}</SectionLabel>
            <h1 id="topics-hero-title" className="topics-hero__title">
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
            <p className="body-text topics-hero__text">{hero.text}</p>
          </div>

          <figure className="topics-hero__note" aria-label={hero.handwritten.join(' ')}>
            <Enso className="topics-hero__enso" strokeScale={0.9} />
            <figcaption className="handwritten" aria-hidden="true">
              {hero.handwritten.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <svg className="topics-hero__underline" viewBox="0 0 60 8" aria-hidden="true">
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

        <nav className="topics-tracks-nav" aria-label="Jump to programme audience">
          <ul className="topics-tracks-nav__list">
            {tracks.map((track) => (
              <li key={track.id} className="topics-tracks-nav__item">
                <a href={`#${track.id}`} className="topics-tracks-nav__link">
                  <span className="topics-tracks-nav__head">
                    <span className="topics-tracks-nav__num">{track.num}</span>
                    <ArrowDownRight
                      className="topics-tracks-nav__arrow"
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="topics-tracks-nav__name">{track.navTitle}</span>
                  <span className="topics-tracks-nav__meta">{track.navMeta}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
