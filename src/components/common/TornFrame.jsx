import { useId, useMemo } from 'react';

/* Small seeded PRNG so every torn edge is unique but stable between renders. */
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds an irregular torn-paper outline in objectBoundingBox units (0–1).
 * `inset` pushes the outline inwards, `jag` controls roughness and the
 * slow wave adds the gently uneven silhouette of hand-torn paper.
 */
function tornPath(seed, { inset = 0, jagX = 0.012, jagY = 0.03, steps = 46 } = {}) {
  const rand = mulberry32(seed);
  const pts = [];
  const wave = (t, amp, phase) => Math.sin(t * Math.PI * 2 * 1.5 + phase) * amp;
  const p1 = rand() * 6;
  const p2 = rand() * 6;

  const edge = (count, fn) => {
    for (let i = 0; i < count; i += 1) fn(i / count);
  };
  const r = () => rand() * rand();

  // top edge (left → right)
  edge(steps, (t) => pts.push([t, inset + jagY * 0.35 + wave(t, jagY * 0.45, p1) + r() * jagY]));
  // right edge (top → bottom)
  edge(Math.round(steps / 2), (t) => pts.push([1 - inset - jagX * 0.35 - wave(t, jagX * 0.5, p2) - r() * jagX, t]));
  // bottom edge (right → left)
  edge(steps, (t) => pts.push([1 - t, 1 - inset - jagY * 0.35 - wave(t, jagY * 0.45, p2) - r() * jagY]));
  // left edge (bottom → top)
  edge(Math.round(steps / 2), (t) => pts.push([inset + jagX * 0.35 + wave(t, jagX * 0.5, p1) + r() * jagX, 1 - t]));

  return `M${pts.map(([x, y]) => `${x.toFixed(4)} ${Math.min(1, Math.max(0, y)).toFixed(4)}`).join(' L')} Z`;
}

/**
 * Portrait framed by layered, hand-torn paper. The back layer is a paler
 * paper sheet; the photograph is clipped to a second, slightly smaller tear.
 */
export default function TornFrame({ src, alt, seed = 1, focus = '50% 30%', zoom = 1, origin = '50% 40%' }) {
  const raw = useId().replace(/:/g, '');
  const backId = `torn-back-${raw}`;
  const frontId = `torn-front-${raw}`;

  const [back, front] = useMemo(
    () => [
      tornPath(seed, { inset: 0, jagX: 0.016, jagY: 0.036, steps: 52 }),
      tornPath(seed + 101, { inset: 0.014, jagX: 0.012, jagY: 0.028, steps: 60 }),
    ],
    [seed],
  );

  return (
    <div className="torn-frame">
      <svg className="torn-frame__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <clipPath id={backId} clipPathUnits="objectBoundingBox">
          <path d={back} />
        </clipPath>
        <clipPath id={frontId} clipPathUnits="objectBoundingBox">
          <path d={front} />
        </clipPath>
      </svg>
      <div className="torn-frame__paper" style={{ clipPath: `url(#${backId})` }} />
      <div className="torn-frame__photo" style={{ clipPath: `url(#${frontId})` }}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: focus, transform: `scale(${zoom})`, transformOrigin: origin }}
        />
      </div>
    </div>
  );
}
