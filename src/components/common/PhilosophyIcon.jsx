import { Leaf, Sun } from 'lucide-react';

const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

function Mountains(props) {
  return (
    <svg viewBox="0 0 64 32" {...common} {...props}>
      <path d="M2 27 L19 9 L28 18 L37 6 L62 27" />
      <path d="M14 15 l3.2 2.4 L19.5 15 l2 2" strokeWidth="1" />
      <path d="M33 11 l2.6 2.4 L37.6 11 l2.2 2.2" strokeWidth="1" />
    </svg>
  );
}

function LastingImpact(props) {
  return (
    <svg viewBox="0 0 44 44" {...common} {...props}>
      <circle cx="22" cy="22" r="2.75" />
      <path d="M15 17.1 A 8.5 8.5 0 0 1 29.7 25.6" />
      <path d="M26.9 29 A 8.5 8.5 0 0 1 13.6 20.5" />
      <path d="M8.2 19.6 A 14 14 0 0 1 35.2 17.2" />
      <path d="M35.8 24.4 A 14 14 0 0 1 9.3 27.9" />
      <path d="M25.4 2.8 A 19.5 19.5 0 0 1 41.1 26.1" strokeWidth="1.05" />
      <path d="M26.1 41.1 A 19.5 19.5 0 0 1 2.9 17.9" strokeWidth="1.05" />
    </svg>
  );
}

export default function PhilosophyIcon({ name }) {
  switch (name) {
    case 'leaf':
      return <Leaf className="philo-icon philo-icon--leaf" strokeWidth={1.1} aria-hidden="true" />;
    case 'mountain':
      return <Mountains className="philo-icon philo-icon--mountain" />;
    case 'sun':
      return <Sun className="philo-icon philo-icon--sun" strokeWidth={1.1} aria-hidden="true" />;
    case 'impact':
    default:
      return <LastingImpact className="philo-icon philo-icon--impact" />;
  }
}
