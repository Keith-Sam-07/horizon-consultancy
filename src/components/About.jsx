import { about } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import Enso from './common/Enso';
import { ArrowLink, Lines, SectionLabel } from './common/Typography';

export default function About() {
  const [ref, revealed] = useReveal({ threshold: 0.04, rootMargin: '0px 0px 0px 0px' });

  return (
    <section id="about" className={`about ${revealed ? 'is-revealed' : ''}`} ref={ref}>
      <div className="about__media wipe wipe--soft">
        <img src={about.image} alt="Handmade ceramic vase with dried branches on a rustic stone plinth" loading="lazy" decoding="async" />
      </div>

      <div className="about__body texture">
        <div className="about__copy">
          <SectionLabel>{about.label}</SectionLabel>
          <h2 className="h2 about__title">
            <Lines lines={about.headingLines} />
          </h2>
          <p className="body-text about__text">{about.text}</p>
          <ArrowLink href={about.link.href}>{about.link.label}</ArrowLink>
        </div>

        <figure className="about__note" aria-label="Different journeys. Same purpose.">
          <Enso className="about__enso" strokeScale={0.9} />
          <figcaption className="handwritten" aria-hidden="true">
            {about.handwritten.map((l) => (
              <span key={l}>{l}</span>
            ))}
            <svg className="about__underline" viewBox="0 0 60 8" aria-hidden="true">
              <path d="M2 6 C 18 2, 38 1.5, 58 2.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
