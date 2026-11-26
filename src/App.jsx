import { useState } from 'react';
import { RouterProvider } from './components/common/Router';
import { useRouter } from './hooks/useRouter';
import Navbar from './components/Navbar';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SpeakersPage from './pages/SpeakersPage';
import TopicsPage from './pages/TopicsPage';
import ContactPage from './pages/ContactPage';

function AppShell() {
  const { pathname } = useRouter();
  const [bookingState, setBookingState] = useState({ open: false, topic: '', key: 0 });

  const openBooking = (topic = '') =>
    setBookingState((prev) => ({ open: true, topic, key: prev.key + 1 }));
  const closeBooking = () => setBookingState((prev) => ({ ...prev, open: false }));

  const isAbout = pathname === '/about';
  const isSpeakers = pathname === '/speakers';
  const isTopics = pathname === '/topics';
  const isContact = pathname === '/contact';

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar onBookClick={() => openBooking('')} onDarkHero={isAbout} />
      <main id="main">
        {isAbout ? (
          <AboutPage onBookClick={() => openBooking('')} />
        ) : isSpeakers ? (
          <SpeakersPage onBookClick={() => openBooking('')} />
        ) : isTopics ? (
          <TopicsPage onBookClick={(topic = '') => openBooking(topic)} />
        ) : isContact ? (
          <ContactPage />
        ) : (
          <HomePage onBookClick={() => openBooking('')} />
        )}
      </main>

      <BookingModal
        open={bookingState.open}
        initialTopic={bookingState.topic}
        sessionKey={bookingState.key}
        onClose={closeBooking}
      />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
