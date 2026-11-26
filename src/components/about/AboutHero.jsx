import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { aboutPage } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import VideoModal from '../VideoModal';

export default function AboutHero({ onBookClick }) {
  const { hero } = aboutPage;
  const [ref, revealed] = useReveal({ immediate: true });
  const videoRef = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [playing, setPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (playing) {
      vid.play().catch(() => setPlaying(false));
    } else {
      vid.pause();
    }
  }, [playing]);

  const togglePlay = () => setPlaying((prev) => !prev);
  const toggleMute = () => setMuted((prev) => !prev);

  return (
    <section id="about-hero" className={`about-hero ${revealed ? 'is-revealed' : ''}`} ref={ref}>
      <div className="about-hero__media" aria-hidden="true">
        {hero.videoUrl ? (
          <video
            ref={videoRef}
            className="about-hero__video"
            autoPlay={playing}
            muted={muted}
            loop
            playsInline
            poster={hero.posterImage}
          >
            <source src={hero.videoUrl} />
          </video>
        ) : (
          <div className="about-hero__fallback">
            <img
              className="about-hero__fallback-img"
              src={hero.posterImage}
              alt=""
              fetchPriority="high"
              decoding="async"
            />
            <span className="about-hero__spotlight" />
          </div>
        )}
      </div>

      <div className="about-hero__scrim" aria-hidden="true" />

      <div className="about-hero__content container">
        <p className="about-hero__eyebrow">{hero.eyebrow}</p>

        <h1 className="about-hero__title">
          {hero.headingLines.map((line) => (
            <span className="line" key={line.text || line.emphasis}>
              {line.emphasis ? (
                <>
                  <em>{line.emphasis}</em>
                  {line.suffix}
                </>
              ) : (
                line.text
              )}
            </span>
          ))}
        </h1>

        <p className="about-hero__text">{hero.text}</p>

        <div className="about-hero__actions">
          <button type="button" className="btn btn--light btn--lg" onClick={onBookClick}>
            {hero.primaryCta.label}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <span className="about-hero__divider" aria-hidden="true" />
          <button type="button" className="play-link play-link--light" onClick={() => setVideoOpen(true)}>
            <span className="play-link__circle">
              <Play size={11} strokeWidth={0} fill="currentColor" aria-hidden="true" />
            </span>
            {hero.secondaryCta.label}
          </button>
        </div>
      </div>

      <a href="#trusted-by" className="about-hero__scroll">
        <span>{hero.scrollLabel}</span>
        <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
      </a>

      {hero.videoUrl && (
        <div className="about-hero__video-controls" aria-label="Background video controls">
          <button
            type="button"
            className="about-hero__ctrl-btn"
            onClick={togglePlay}
            aria-label={playing ? 'Pause stage video' : 'Play stage video'}
            aria-pressed={!playing}
          >
            {playing ? <Pause size={14} strokeWidth={1.6} /> : <Play size={14} strokeWidth={1.6} />}
          </button>
          <button
            type="button"
            className="about-hero__ctrl-btn"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute stage video' : 'Mute stage video'}
            aria-pressed={!muted}
          >
            {muted ? <VolumeX size={14} strokeWidth={1.6} /> : <Volume2 size={14} strokeWidth={1.6} />}
          </button>
        </div>
      )}

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        videoUrl={hero.stageReelUrl}
        label="Stage Showreel"
        title="Stage reel coming soon."
        description="We are assembling highlights of our speakers live on stage. In the meantime, start a conversation about bringing our team to your event."
      />
    </section>
  );
}
