import TopicsHero from '../components/topics/TopicsHero';
import AudienceTracks from '../components/topics/AudienceTracks';
import DeliveryFormats from '../components/topics/DeliveryFormats';
import FinalCTA from '../components/FinalCTA';

export default function TopicsPage({ onBookClick }) {
  return (
    <>
      <TopicsHero />
      <AudienceTracks onBookClick={onBookClick} />
      <DeliveryFormats />
      <FinalCTA onBookClick={() => onBookClick('')} />
    </>
  );
}
