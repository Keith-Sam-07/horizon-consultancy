import { talks } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { ArrowLink, Lines, SectionLabel } from './common/Typography';

function TalkCard({ talk, index, onSelect }) {
  return (
    <button
      type="button"
      className="talk-card"
      style={{ '--delay': `${index * 140}ms` }}
      onClick={() => onSelect(index)}
      aria-label={`${talk.titleLines.join(' ')} — view talk details`}
    >
      <div className="talk-card__media wipe wipe--card">
        <img src={talk.image} alt={talk.alt} loading="lazy" decoding="async" />
      </div>
      <div className="talk-card__body">
        <h3 className="talk-card__title">
          <Lines lines={talk.titleLines} />
        </h3>
        <p className="talk-card__text">{talk.text}</p>
      </div>
    </button>
  );
}

export default function SignatureTalks({ onSelectTopic }) {
  const [ref, revealed] = useReveal({ threshold: 0.12 });

  return (
    <section id="topics" className={`talks ${revealed ? 'is-revealed' : ''}`} ref={ref} aria-labelledby="talks-title">
      <div className="talks__inner container">
        <div className="talks__intro">
          <SectionLabel>{talks.label}</SectionLabel>
          <h2 id="talks-title" className="h2 talks__title">
            <Lines lines={talks.headingLines} />
          </h2>
          <p className="body-text talks__text">{talks.text}</p>
          <ArrowLink href={talks.link.href} className="arrow-link--light">
            {talks.link.label}
          </ArrowLink>
        </div>

        <div className="talks__cards" role="list">
          {talks.items.map((talk, i) => (
            <div role="listitem" key={talk.id} className="talks__cell">
              <TalkCard talk={talk} index={i} onSelect={(idx) => onSelectTopic?.(idx)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
