import { aboutPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import Enso from '../common/Enso';
import { Lines, SectionLabel } from '../common/Typography';

export default function MissionOrigins() {
  const { origins, missionQuote } = aboutPage;
  const [ref, revealed] = useReveal({ threshold: 0.08 });

  return (
    <>
      <section className={`origins texture ${revealed ? 'is-revealed' : ''}`} ref={ref} aria-labelledby="origins-title">
        <div className="container origins__grid">
          <div className="origins__aside">
            <SectionLabel>{origins.label}</SectionLabel>
            <h2 id="origins-title" className="h2 origins__title">
              <Lines lines={origins.headingLines} />
            </h2>

            <figure className="origins__note" aria-label={origins.handwritten.join(' ')}>
              <Enso className="origins__enso" strokeScale={0.9} />
              <figcaption className="handwritten" aria-hidden="true">
                {origins.handwritten.map((line) => (
                  <span key={line}>{line}</span>
                ))}
                <svg className="origins__underline" viewBox="0 0 60 8" aria-hidden="true">
                  <path d="M2 6 C 18 2, 38 1.5, 58 2.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </figcaption>
            </figure>

            <dl className="origins__stats">
              {origins.stats.map((stat) => (
                <div key={stat.label} className="origins__stat">
                  <dt className="origins__stat-val">{stat.value}</dt>
                  <dd className="origins__stat-label">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="origins__story">
            <div className="origins__block">
              <h3 className="origins__subhead">{origins.originTitle}</h3>
              <div className="origins__paragraphs">
                {origins.originParagraphs.map((paragraph) => (
                  <p key={paragraph} className="body-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="origins__block origins__mission">
              <h3 className="origins__subhead">{origins.missionTitle}</h3>
              <ul className="origins__pillars">
                {origins.missionPillars.map((pillar) => (
                  <li key={pillar.num} className="origins__pillar">
                    <span className="origins__pillar-num">{pillar.num}</span>
                    <div>
                      <h4 className="origins__pillar-title">{pillar.title}</h4>
                      <p className="origins__pillar-text">{pillar.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-quote" aria-label="Mission quote">
        <Enso className="mission-quote__enso" strokeScale={0.85} />
        <div className="container mission-quote__inner">
          <SectionLabel line={false}>{missionQuote.label}</SectionLabel>
          <blockquote className="mission-quote__text">
            <p>
              <span className="mission-quote__mark" aria-hidden="true">“</span>
              {missionQuote.quoteBefore}
              <em>{missionQuote.quoteEmphasis}</em>
              {missionQuote.quoteAfter}
              <span className="mission-quote__mark" aria-hidden="true">”</span>
            </p>
          </blockquote>
          <span className="mission-quote__rule" aria-hidden="true" />
          <p className="mission-quote__attr">{missionQuote.attribution}</p>
        </div>
      </section>
    </>
  );
}
