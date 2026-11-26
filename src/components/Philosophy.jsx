import { philosophy } from '../data/content';
import PhilosophyIcon from './common/PhilosophyIcon';
import { Lines, SectionLabel } from './common/Typography';

export default function Philosophy() {
  return (
    <section className="philosophy texture" aria-labelledby="philosophy-title">
      <div className="philosophy__inner container">
        <div className="philosophy__intro">
          <SectionLabel>{philosophy.label}</SectionLabel>
          <h2 id="philosophy-title" className="h2 philosophy__title">
            <Lines lines={philosophy.headingLines} />
          </h2>
        </div>

        <ul className="philosophy__list">
          {philosophy.items.map((item) => (
            <li className="philosophy__item" key={item.title}>
              <div className="philosophy__icon">
                <PhilosophyIcon name={item.icon} />
              </div>
              <h3 className="philosophy__item-title">{item.title}</h3>
              <p className="philosophy__item-text">
                {item.text.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
