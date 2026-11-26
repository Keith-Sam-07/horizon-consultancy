import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { testimonials } from '../data/content';
import { SectionLabel } from './common/Typography';

function wrapOffset(value, width) {
  if (width <= 0) return 0;
  return ((value % width) + width) % width;
}

function TestimonialCard({ item }) {
  return (
    <article className="testimonial-card" aria-label={`${item.orgName} testimonial`}>
      <div className="testimonial-card__media">
        <img
          src={item.photo}
          alt={item.photoAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          style={{ objectPosition: item.photoFocus }}
        />
      </div>

      <blockquote className="testimonial-card__quote">
        <p>
          “
          {item.quote.map((part, idx) =>
            typeof part === 'string' ? (
              part
            ) : (
              <strong key={`${item.id}-s-${idx}`}>{part.strong}</strong>
            ),
          )}
          ”
        </p>
      </blockquote>

      <footer className="testimonial-card__org">
        <div className="testimonial-card__logo">
          {item.logo ? (
            <img
              src={item.logo}
              alt={`${item.orgName} logo`}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ) : (
            <span className="testimonial-card__monogram" aria-hidden="true">
              {item.monogram}
            </span>
          )}
        </div>
        <div className="testimonial-card__meta">
          <p className="testimonial-card__org-name">{item.orgName}</p>
          <p className="testimonial-card__org-role">{item.orgRole}</p>
        </div>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  const { items } = testimonials;
  const [userPaused, setUserPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const headRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstSetRef = useRef(null);

  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const initializedRef = useRef(false);
  const stepRemainingRef = useRef(0);

  const userPausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStateRef = useRef(null);

  const applyTransform = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    trackEl.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;
  }, []);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    const firstSetEl = firstSetRef.current;
    const trackEl = trackRef.current;
    if (!firstSetEl || !trackEl) return undefined;

    const mqReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let reduced = Boolean(mqReduced?.matches);

    const measure = () => {
      const nextWidth = firstSetEl.getBoundingClientRect().width;
      if (nextWidth <= 0) return;

      if (!initializedRef.current) {
        const headRect = headRef.current?.getBoundingClientRect();
        const viewportRect = viewportRef.current?.getBoundingClientRect();
        const padLeft = headRef.current
          ? parseFloat(window.getComputedStyle(headRef.current).paddingLeft) || 0
          : 0;
        const initialPad =
          headRect && viewportRect ? Math.max(0, headRect.left + padLeft - viewportRect.left) : 0;

        offsetRef.current = wrapOffset(nextWidth - initialPad, nextWidth);
        initializedRef.current = true;
      } else if (setWidthRef.current > 0) {
        offsetRef.current = wrapOffset(offsetRef.current, nextWidth);
      }

      setWidthRef.current = nextWidth;
      applyTransform();
    };

    measure();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(firstSetEl);
      if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    } else {
      window.addEventListener('resize', measure, { passive: true });
    }

    let rafId = 0;
    let lastTime = 0;

    const tick = (now) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const width = setWidthRef.current;
      const viewportEl = viewportRef.current;

      if (width > 0) {
        let changed = false;

        if (!reduced && Math.abs(stepRemainingRef.current) > 0.4) {
          const delta = stepRemainingRef.current * (1 - Math.exp(-10 * dt));
          stepRemainingRef.current -= delta;
          offsetRef.current = wrapOffset(offsetRef.current + delta, width);
          changed = true;
        } else if (Math.abs(stepRemainingRef.current) > 0) {
          offsetRef.current = wrapOffset(offsetRef.current + stepRemainingRef.current, width);
          stepRemainingRef.current = 0;
          changed = true;
        }

        let isHovered = false;
        let isKeyboardFocused = false;
        if (viewportEl) {
          isHovered = viewportEl.matches(':hover');
          try {
            isKeyboardFocused = viewportEl.matches(':focus-visible');
          } catch {
            isKeyboardFocused = false;
          }
        }

        const autoPaused =
          userPausedRef.current ||
          isHovered ||
          isKeyboardFocused ||
          draggingRef.current;

        if (!autoPaused && !reduced) {
          offsetRef.current = wrapOffset(offsetRef.current + 34 * dt, width);
          changed = true;
        }

        if (changed) applyTransform();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onVisibility = () => {
      if (!document.hidden) lastTime = 0;
    };
    const onWindowBlur = () => {
      draggingRef.current = false;
      dragStateRef.current = null;
      setDragging(false);
    };
    const onReducedChange = (e) => {
      reduced = e.matches;
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onWindowBlur);
    mqReduced?.addEventListener('change', onReducedChange);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onWindowBlur);
      mqReduced?.removeEventListener('change', onReducedChange);
    };
  }, [applyTransform]);

  const stepBy = (dir) => {
    const firstSetEl = firstSetRef.current;
    const width = setWidthRef.current;
    if (!firstSetEl || width <= 0) return;

    const firstCard = firstSetEl.children[0];
    const secondCard = firstSetEl.children[1];
    const step =
      firstCard && secondCard
        ? secondCard.offsetLeft - firstCard.offsetLeft
        : (firstCard?.offsetWidth ?? 360) + 32;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      offsetRef.current = wrapOffset(offsetRef.current + dir * step, width);
      applyTransform();
      return;
    }

    stepRemainingRef.current += dir * step;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      active: false,
    };
  };

  const onPointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const totalDx = e.clientX - drag.startX;
    if (!drag.active && Math.abs(totalDx) >= 6) {
      drag.active = true;
      draggingRef.current = true;
      setDragging(true);
      stepRemainingRef.current = 0;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    if (!drag.active) return;

    const dx = e.clientX - drag.lastX;
    drag.lastX = e.clientX;

    const width = setWidthRef.current;
    if (width > 0) {
      offsetRef.current = wrapOffset(offsetRef.current - dx, width);
      applyTransform();
    }
  };

  const endDrag = (e) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (drag.active) {
      draggingRef.current = false;
      setDragging(false);
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        // Pointer capture may already be released by the browser.
      }
    }
    dragStateRef.current = null;
  };

  return (
    <section
      id="testimonials"
      className="testimonials texture"
      aria-labelledby="testimonials-title"
    >
      <div ref={headRef} className="container testimonials__head">
        <div>
          <SectionLabel>{testimonials.label}</SectionLabel>
          <h2 id="testimonials-title" className="h2 testimonials__title">
            {testimonials.heading}
          </h2>
        </div>

        <div className="testimonials__controls">
          <button
            type="button"
            className="circle-btn"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            aria-label={userPaused ? 'Resume testimonials slider' : 'Pause testimonials slider'}
          >
            {userPaused ? <Play size={13} strokeWidth={1.6} /> : <Pause size={13} strokeWidth={1.6} />}
          </button>
          <button
            type="button"
            className="circle-btn"
            onClick={() => stepBy(-1)}
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={15} strokeWidth={1.4} />
          </button>
          <button
            type="button"
            className="circle-btn"
            onClick={() => stepBy(1)}
            aria-label="Next testimonial"
          >
            <ArrowRight size={15} strokeWidth={1.4} />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`testimonials__viewport ${dragging ? 'is-dragging' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Organisation and university testimonials"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="testimonials__track">
          <div ref={firstSetRef} className="testimonials__set">
            {items.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
          <div className="testimonials__set" aria-hidden="true">
            {items.map((item) => (
              <TestimonialCard key={`${item.id}-dup`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
