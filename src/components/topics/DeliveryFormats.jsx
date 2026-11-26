import { topicsPage } from '../../data/content';
import Enso from '../common/Enso';
import { Lines, SectionLabel } from '../common/Typography';

export default function DeliveryFormats() {
  const { formats, process } = topicsPage;

  return (
    <>
      <section className="topics-formats" aria-labelledby="formats-title">
        <Enso className="topics-formats__enso" strokeScale={0.85} />
        <div className="container">
          <div className="topics-formats__head">
            <SectionLabel>{formats.label}</SectionLabel>
            <h2 id="formats-title" className="h2 topics-formats__title">
              {formats.heading}
            </h2>
          </div>

          <ul className="topics-formats__grid">
            {formats.items.map((item) => (
              <li key={item.num} className="topics-formats__item">
                <span className="topics-formats__num">{item.num}</span>
                <h3 className="topics-formats__item-title">{item.title}</h3>
                <p className="topics-formats__duration">{item.duration}</p>
                <p className="topics-formats__text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="topics-process texture" aria-labelledby="process-title">
        <div className="container topics-process__grid">
          <div className="topics-process__intro">
            <SectionLabel>{process.label}</SectionLabel>
            <h2 id="process-title" className="h2 topics-process__title">
              <Lines lines={process.headingLines} />
            </h2>
          </div>

          <ol className="topics-process__steps">
            {process.steps.map((step) => (
              <li key={step.num} className="topics-process__step">
                <span className="topics-process__num">{step.num}</span>
                <h3 className="topics-process__step-title">{step.title}</h3>
                <p className="topics-process__step-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
