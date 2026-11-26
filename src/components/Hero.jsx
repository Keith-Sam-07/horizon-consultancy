import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { hero } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import VideoModal from './VideoModal';
import { Lines } from './common/Typography';

export default function Hero({ onBookClick }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [ref, revealed] = useReveal({ immediate: true });

  return (
    <section id="home" className={`hero ${revealed ? 'is-revealed' : ''}`} ref={ref}>
      <div className="hero__media wipe wipe--hero" aria-hidden="true">
        <img src={hero.image} alt="" fetchPriority="high" decoding="async" />
      </div>
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__content container">
        <p className="hero__eyebrow">
          {hero.eyebrow[0]}
          <span className="hero__slash" aria-hidden="true">/</span>
          {hero.eyebrow[1]}
        </p>
        <h1 className="hero__title">
          <Lines lines={hero.headingLines} />
        </h1>
        <p className="hero__text">{hero.text}</p>

        <div className="hero__actions">
          <button type="button" className="btn btn--dark btn--lg" onClick={onBookClick}>
            {hero.primaryCta.label}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <span className="hero__divider" aria-hidden="true" />
          <button type="button" className="play-link" onClick={() => setVideoOpen(true)}>
            <span className="play-link__circle">
              <Play size={11} strokeWidth={0} fill="currentColor" aria-hidden="true" />
            </span>
            {hero.secondaryCta.label}
          </button>
        </div>
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
