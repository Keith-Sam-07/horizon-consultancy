import { ArrowRight } from 'lucide-react';
import { Link } from './Router';

export function SectionLabel({ children, line = true, className = '' }) {
  return (
    <p className={`section-label ${line ? 'section-label--line' : ''} ${className}`}>
      <span>{children}</span>
    </p>
  );
}

export function ArrowLink({ href = '/', children, className = '', ...rest }) {
  const isInternal = href.startsWith('/') || href.startsWith('#');
  const Comp = isInternal ? Link : 'a';

  return (
    <Comp href={href} className={`arrow-link ${className}`} {...rest}>
      <span className="arrow-link__text">{children}</span>
      <ArrowRight className="arrow-link__icon" size={16} strokeWidth={1.4} aria-hidden="true" />
    </Comp>
  );
}

/** Renders an array of strings as separate lines inside a heading. */
export function Lines({ lines }) {
  return lines.map((line, i) => (
    <span className="line" key={line}>
      {line}
      {i < lines.length - 1 && ' '}
    </span>
  ));
}
