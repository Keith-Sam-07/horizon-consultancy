import { useCallback, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { team } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import TornFrame from './common/TornFrame';
import { ArrowLink, Lines, SectionLabel } from './common/Typography';
import TeamMemberDialog from './TeamMemberDialog';

export default function Team() {
  const [ref, revealed] = useReveal({ threshold: 0.05, rootMargin: '0px 0px 0px 0px' });
  const [activeIndex, setActiveIndex] = useState(null);
  const [originRect, setOriginRect] = useState(null);
  const triggerRefs = useRef([]);
  const portraitRefs = useRef([]);

  const getPortraitRect = useCallback((index) => {
    const el = portraitRefs.current[index];
    return el ? el.getBoundingClientRect() : null;
  }, []);

  const openMember = (index) => {
    const rect = portraitRefs.current[index]?.getBoundingClientRect();
    setOriginRect(
      rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null,
    );
    setActiveIndex(index);
  };

  const handleCloseComplete = useCallback((closedIndex) => {
    setActiveIndex(null);
    setOriginRect(null);
    requestAnimationFrame(() => {
      triggerRefs.current[closedIndex]?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <section id="team" className={`team texture ${revealed ? 'is-revealed' : ''}`} ref={ref} aria-labelledby="team-title">
      <div className="container">
        <div className="team__head">
          <div>
            <SectionLabel>{team.label}</SectionLabel>
            <h2 id="team-title" className="h2 team__title">
              <Lines lines={team.headingLines} />
            </h2>
          </div>
          <ArrowLink href={team.link.href} className="arrow-link--small">
            {team.link.label}
          </ArrowLink>
        </div>

        <ul className="team__grid">
          {team.members.map((m, i) => (
            <li
              className={`member ${activeIndex === i ? 'is-morphing' : ''}`}
              key={m.id}
              style={{ '--delay': `${i * 150}ms` }}
            >
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                className="member__trigger"
                onClick={() => openMember(i)}
                aria-haspopup="dialog"
                aria-expanded={activeIndex === i}
                aria-label={`${m.name} — view role and focus areas`}
              >
                <div
                  ref={(el) => {
                    portraitRefs.current[i] = el;
                  }}
                  className="member__portrait soft-reveal"
                >
                  <TornFrame src={m.image} alt={`Portrait of ${m.name}`} seed={m.seed} focus={m.focus} zoom={m.zoom} origin={m.origin} />
                </div>
                <h3 className="member__name">{m.name}</h3>
                <p className="member__tags">
                  {m.tags.map((t, j) => (
                    <span key={t}>
                      {t}
                      {j < m.tags.length - 1 && <span className="member__sep" aria-hidden="true">·</span>}
                    </span>
                  ))}
                </p>
                <span className="member__more" aria-hidden="true">
                  <span className="member__more-icon">
                    <Plus size={12} strokeWidth={1.6} />
                  </span>
                  <span className="member__more-label">View profile</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <TeamMemberDialog
        members={team.members}
        activeIndex={activeIndex}
        initialOriginRect={originRect}
        getPortraitRect={getPortraitRect}
        onChangeIndex={setActiveIndex}
        onRequestCloseComplete={handleCloseComplete}
      />
    </section>
  );
}
