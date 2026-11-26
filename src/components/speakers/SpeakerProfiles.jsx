import { speakersPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import TornFrame from '../common/TornFrame';
import { SectionLabel } from '../common/Typography';

function SpeakerDossier({ speaker, index }) {
  const [ref, revealed] = useReveal({ threshold: 0.1 });
  const isAlt = index % 2 === 1;

  return (
    <article
      id={speaker.id}
      ref={ref}
      className={`speaker-profile texture ${isAlt ? 'speaker-profile--alt speaker-profile--reversed' : ''} ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby={`speaker-title-${speaker.id}`}
    >
      <div className="container speaker-profile__grid">
        <div className="speaker-profile__media">
          <span className="speaker-profile__num" aria-hidden="true">
            {speaker.num}
          </span>
          <div className="speaker-profile__portrait soft-reveal">
            <TornFrame
              src={speaker.image}
              alt={`Portrait of ${speaker.name}`}
              seed={speaker.seed}
              focus={speaker.focus}
              zoom={speaker.zoom}
              origin={speaker.origin}
            />
          </div>
          <dl className="speaker-credentials">
            {speaker.credentials.map((cred) => (
              <div key={cred.value} className="speaker-credentials__item">
                <dt className="speaker-credentials__val">{cred.value}</dt>
                <dd className="speaker-credentials__label">{cred.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="speaker-profile__content">
          <SectionLabel>{speaker.tags.join(' · ')}</SectionLabel>
          <h2 id={`speaker-title-${speaker.id}`} className="h2 speaker-profile__name">
            {speaker.name}
          </h2>
          <p className="speaker-profile__role">{speaker.role}</p>
          <p className="body-text speaker-profile__bio">{speaker.bio}</p>

          <div className="speaker-expertise">
            <p className="speaker-expertise__subhead">Key Focus Areas</p>
            <ul className="speaker-expertise__list">
              {speaker.specialties.map((item) => (
                <li key={item} className="speaker-expertise__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SpeakerProfiles() {
  return (
    <div className="speaker-profiles">
      {speakersPage.speakers.map((speaker, index) => (
        <SpeakerDossier key={speaker.id} speaker={speaker} index={index} />
      ))}
    </div>
  );
}
