import { speakersPage } from '../../data/content';
import Enso from '../common/Enso';
import { SectionLabel } from '../common/Typography';

export default function CollectiveBand() {
  const { collective } = speakersPage;

  return (
    <section className="collective-band" aria-labelledby="collective-title">
      <Enso className="collective-band__enso" strokeScale={0.85} />
      <div className="container collective-band__inner">
        <div className="collective-band__copy">
          <SectionLabel>{collective.label}</SectionLabel>
          <h2 id="collective-title" className="h2 collective-band__title">
            {collective.heading}
          </h2>
          <p className="collective-band__text">{collective.text}</p>
        </div>

        <dl className="collective-band__stats">
          {collective.stats.map((stat) => (
            <div key={stat.label} className="collective-band__stat">
              <dt className="collective-band__stat-val">{stat.value}</dt>
              <dd className="collective-band__stat-label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
