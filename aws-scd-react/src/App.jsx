import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar            from './components/Navbar';
import Footer            from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

import HomePage     from './pages/HomePage';
import SponsorsPage from './pages/SponsorsPage';
import AboutPage    from './pages/AboutPage';
import AgendaPage   from './pages/AgendaPage';
import SpeakersPage from './pages/SpeakersPage';
import VenuePage    from './pages/VenuePage';
import TicketsPage  from './pages/TicketsPage';
import EventsPage   from './pages/EventsPage';
import ContactPage  from './pages/ContactPage';
import FAQPage      from './pages/FAQPage';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  return (
    <>
      <div className="checker-strip" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/speakers" element={<SpeakersPage />} />
          <Route path="/venue" element={<VenuePage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
        </Routes>
      </main>

      <ScrollToTopButton />
      <div className="checker-strip" />
      <Footer />
    </>
  );
}
