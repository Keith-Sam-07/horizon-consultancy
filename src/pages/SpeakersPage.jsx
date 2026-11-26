import SpeakersHero from '../components/speakers/SpeakersHero';
import CollectiveBand from '../components/speakers/CollectiveBand';
import SpeakerProfiles from '../components/speakers/SpeakerProfiles';
import FinalCTA from '../components/FinalCTA';

export default function SpeakersPage({ onBookClick }) {
  return (
    <>
      <SpeakersHero />
      <CollectiveBand />
      <SpeakerProfiles />
      <FinalCTA onBookClick={() => onBookClick()} />
    </>
  );
}
