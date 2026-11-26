import { useEffect, useState } from 'react';

const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (v, start, end) => {
  const t = clamp01((v - start) / (end - start));
  return t * t * (3 - 2 * t);
};

// Shrink + pull-in starts right-to-left ('n' → 'o') before each glyph fades
const SHRINK_STAGES = [
  ['--p-s0', 0.38, 0.82],
  ['--p-s1', 0.32, 0.74],
  ['--p-s2', 0.26, 0.68],
  ['--p-s3', 0.2, 0.62],
  ['--p-s4', 0.14, 0.56],
  ['--p-s5', 0.08, 0.5],
];

// Delayed ink dissolve keeps each shrinking glyph visible through mid-motion
const FADE_STAGES = [
  ['--p-f0', 0.56, 0.84],
  ['--p-f1', 0.5, 0.76],
  ['--p-f2', 0.44, 0.7],
  ['--p-f3', 0.38, 0.64],
  ['--p-f4', 0.32, 0.58],
  ['--p-f5', 0.26, 0.52],
];

function writeProgressVars(el, p) {
  el.style.setProperty('--p', p.toFixed(4));
  el.style.setProperty('--p-bar', smoothstep(p, 0.02, 0.9).toFixed(4));
  el.style.setProperty('--p-mark', smoothstep(p, 0, 0.95).toFixed(4));
  el.style.setProperty('--p-desc', smoothstep(p, 0, 0.34).toFixed(4));
  el.style.setProperty('--p-desc-collapse', smoothstep(p, 0.14, 0.52).toFixed(4));
  el.style.setProperty('--p-suffix', smoothstep(p, 0, 0.3).toFixed(4));
  el.style.setProperty('--p-suffix-collapse', smoothstep(p, 0.1, 0.46).toFixed(4));
  el.style.setProperty('--p-tail', smoothstep(p, 0.25, 0.88).toFixed(4));
  el.style.setProperty('--p-nav-out', smoothstep(p, 0.04, 0.48).toFixed(4));
  el.style.setProperty('--p-burger', smoothstep(p, 0.58, 0.92).toFixed(4));

  for (let i = 0; i < SHRINK_STAGES.length; i += 1) {
    const [prop, start, end] = SHRINK_STAGES[i];
    el.style.setProperty(prop, smoothstep(p, start, end).toFixed(4));
  }

  for (let i = 0; i < FADE_STAGES.length; i += 1) {
    const [prop, start, end] = FADE_STAGES[i];
    el.style.setProperty(prop, smoothstep(p, start, end).toFixed(4));
  }

  if (p > 0.005) {
    if (el.getAttribute('data-scroll-active') !== 'true') {
      el.setAttribute('data-scroll-active', 'true');
    }
  } else if (el.hasAttribute('data-scroll-active')) {
    el.removeAttribute('data-scroll-active');
  }
}

/**
 * Drives smooth, reversible CSS custom properties from scroll position via
 * exponential damping inside requestAnimationFrame. React state only flips
 * when crossing discrete accessibility/breakpoint boundaries.
 */
export function useScrollProgress({
  targetRef,
  desktopDistance = 340,
  mobileDistance = 220,
  compactThreshold = 0.58,
}) {
  const [isMobileNav, setIsMobileNav] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false,
  );
  const [isCompact, setIsCompact] = useState(() => {
    if (typeof window === 'undefined') return false;
    const dist = window.innerWidth <= 1024 ? mobileDistance : desktopDistance;
    return clamp01(window.scrollY / dist) >= compactThreshold;
  });

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let mobile = mqMobile.matches;
    let reduced = mqReduced.matches;

    const getTargetProgress = () => {
      const dist = mobile ? mobileDistance : desktopDistance;
      return clamp01(window.scrollY / dist);
    };

    let current = getTargetProgress();
    let target = current;
    let lastTime = 0;
    let rafId = 0;
    let prevCompact = current >= compactThreshold;

    const apply = (val) => {
      const el = targetRef.current;
      if (el) writeProgressVars(el, val);
      const nextCompact = val >= compactThreshold;
      if (nextCompact !== prevCompact) {
        prevCompact = nextCompact;
        setIsCompact(nextCompact);
      }
    };

    if (targetRef.current) writeProgressVars(targetRef.current, current);

    const tick = (now) => {
      rafId = 0;
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      if (reduced) {
        current = target;
      } else {
        const diff = target - current;
        if (Math.abs(diff) < 0.0005) {
          current = target;
        } else {
          current += diff * (1 - Math.exp(-14 * dt));
        }
      }

      apply(current);

      if (Math.abs(target - current) >= 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const schedule = () => {
      target = getTargetProgress();
      if (reduced) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        current = target;
        apply(current);
        return;
      }
      if (!rafId && Math.abs(target - current) >= 0.0005) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMediaMobile = (e) => {
      mobile = e.matches;
      setIsMobileNav(mobile);
      schedule();
    };

    const onMediaReduced = (e) => {
      reduced = e.matches;
      schedule();
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    mqMobile.addEventListener('change', onMediaMobile);
    mqReduced.addEventListener('change', onMediaReduced);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mqMobile.removeEventListener('change', onMediaMobile);
      mqReduced.removeEventListener('change', onMediaReduced);
    };
  }, [targetRef, desktopDistance, mobileDistance, compactThreshold]);

  return { isCompact, isMobileNav };
}
