import { aboutPage } from '../../data/content';

function CompanyMark({ company }) {
  if (company.logo) {
    return (
      <img
        className="trusted__logo-img"
        src={company.logo}
        alt={company.name}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <span className={`trusted__mark trusted__mark--${company.variant}`}>
      {company.emblem === 'diamond' && <span className="trusted__emblem trusted__emblem--diamond" aria-hidden="true" />}
      {company.emblem === 'grid' && (
        <span className="trusted__emblem trusted__emblem--grid" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
      <span>{company.name}</span>
    </span>
  );
}

export default function TrustedMarquee() {
  const { trustedBy } = aboutPage;

  return (
    <section id="trusted-by" className="trusted texture" aria-label="Organisations that have trusted us">
      <div className="container">
        <p className="trusted__label">{trustedBy.label}</p>
      </div>

      <div className="trusted__viewport">
        <div className="trusted__track">
          <ul className="trusted__list">
            {trustedBy.companies.map((company) => (
              <li key={company.id} className="trusted__item">
                <CompanyMark company={company} />
              </li>
            ))}
          </ul>

          <ul className="trusted__list" aria-hidden="true">
            {trustedBy.companies.map((company) => (
              <li key={`${company.id}-dup`} className="trusted__item">
                <CompanyMark company={company} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
