import { useId } from 'react';

/**
 * Hand-painted calligraphic ensō brushstroke. Thin layered ink paths with mild
 * fractal displacement mimic dry brush bristles on textured handmade paper.
 */
export default function Enso({ className = '', strokeScale = 1, title, variant = 'open' }) {
  const raw = useId();
  const filterId = `enso-${raw.replace(/:/g, '')}`;
  const s = strokeScale;

  return (
    <svg
      className={`enso ${className}`}
      viewBox="0 0 100 100"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <defs>
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.85" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        {variant === 'closed' ? (
          <>
            {/* delicate nearly-closed calligraphic ensō for the navbar logo */}
            <path d="M72 20 A36 36 0 1 0 85 39" strokeWidth={3.6 * s} opacity="0.92" />
            <path d="M64 15.5 A38.5 38 0 1 0 88.2 44" strokeWidth={1.65 * s} opacity="0.72" />
            <path d="M75 23 A34.2 34.5 0 1 0 83 36" strokeWidth={1.1 * s} opacity="0.65" />
            <path d="M56 13.5 A39.5 39 0 0 0 14 54" strokeWidth={0.9 * s} opacity="0.48" />
            <path d="M22 76 A37 37 0 0 0 87 48" strokeWidth={0.85 * s} opacity="0.45" />
          </>
        ) : (
          <>
            {/* airy sweeping ~220deg dry-brush crescent open on the right */}
            <path d="M54 11 C 28 11, 13 30, 14 53 C 15 76, 33 90, 58 88" strokeWidth={3.2 * s} opacity="0.88" />
            <path d="M61 12.5 C 31 8, 10 28, 11 53 C 12 78, 32 93, 62 90" strokeWidth={1.45 * s} opacity="0.68" />
            <path d="M48 9.5 C 23 13, 8 33, 9.5 55 C 11 74, 26 88, 49 91" strokeWidth={0.9 * s} opacity="0.52" />
            <path d="M57 14 C 33 14, 17 31, 17.5 53 C 18 74, 35 86, 56 85.5" strokeWidth={1.25 * s} opacity="0.6" />
            <path d="M52 17 C 35 19, 21 35, 21.5 53 C 22 71, 36 83, 53 83" strokeWidth={0.75 * s} opacity="0.45" />
            <path d="M68 15 C 54 9, 36 10, 23 20" strokeWidth={0.65 * s} opacity="0.38" />
            <path d="M14 66 C 21 82, 39 92, 66 89" strokeWidth={0.7 * s} opacity="0.42" />
            <path d="M44 10 C 26 15, 13 32, 12 50" strokeWidth={0.85 * s} opacity="0.55" />
          </>
        )}
      </g>
    </svg>
  );
}
