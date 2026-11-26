import { ArrowRight } from 'lucide-react';
import { topicsPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { SectionLabel } from '../common/Typography';

function AudienceTrackSection({ track, index, onBookClick }) {
  const [ref, revealed] = useReveal({ threshold: 0.08 });
  const isAlt = index % 2 === 1;

  return (
    <section
      id={track.id}
      ref={ref}
      className={`audience-track texture ${isAlt ? 'audience-track--alt' : ''} ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby={`track-title-${track.id}`}
    >
      <div className="container audience-track__grid">
        <div className="audience-track__aside">
          <span className="audience-track__num" aria-hidden="true">
            {track.num}
          </span>
          <SectionLabel>{track.label}</SectionLabel>
          <h2 id={`track-title-${track.id}`} className="h2 audience-track__title">
            {track.title}
          </h2>
          <p className="body-text audience-track__summary">{track.summary}</p>

          <div className="audience-track__media wipe wipe--soft">
            <img src={track.image} alt={track.imageAlt} loading="lazy" decoding="async" />
          </div>

          <ul className="audience-track__chips" aria-label="Typical participants">
            {track.audienceChips.map((chip) => (
              <li key={chip} className="audience-track__chip">
                {chip}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn--dark audience-track__cta"
            onClick={() => onBookClick(track.bookingTopic)}
          >
            {track.ctaLabel}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="audience-track__modules">
          {track.modules.map((mod) => (
            <article key={mod.title} className="module-card">
              <p className="module-card__format">{mod.format}</p>
              <h3 className="module-card__title">{mod.title}</h3>
              <p className="module-card__text">{mod.text}</p>
              <ul className="module-card__outcomes">
                {mod.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AudienceTracks({ onBookClick }) {
  return (
    <div className="audience-tracks">
      {topicsPage.tracks.map((track, index) => (
        <AudienceTrackSection
          key={track.id}
          track={track}
          index={index}
          onBookClick={onBookClick}
        />
      ))}
    </div>
  );
}
