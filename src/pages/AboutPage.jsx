import AboutHero from '../components/about/AboutHero';
import TrustedMarquee from '../components/about/TrustedMarquee';
import MissionOrigins from '../components/about/MissionOrigins';
import AboutFaq from '../components/about/AboutFaq';
import FinalCTA from '../components/FinalCTA';

export default function AboutPage({ onBookClick }) {
  return (
    <>
      <AboutHero onBookClick={onBookClick} />
      <TrustedMarquee />
      <MissionOrigins />
      <AboutFaq onBookClick={onBookClick} />
      <FinalCTA onBookClick={onBookClick} />
    </>
  );
}
