import { useState } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Philosophy from '../components/Philosophy';
import SignatureTalks from '../components/SignatureTalks';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import FinalCTA from '../components/FinalCTA';
import TopicModal from '../components/TopicModal';

export default function HomePage({ onBookClick }) {
  const [activeTopicIndex, setActiveTopicIndex] = useState(null);

  return (
    <>
      <Hero onBookClick={onBookClick} />
      <About />
      <Philosophy />
      <SignatureTalks onSelectTopic={(idx) => setActiveTopicIndex(idx)} />
      <Team />
      <Testimonials />
      <FinalCTA onBookClick={onBookClick} />

      <TopicModal
        topicIndex={activeTopicIndex}
        onClose={() => setActiveTopicIndex(null)}
        onChangeIndex={setActiveTopicIndex}
      />
    </>
  );
}
