import { useState, useEffect } from 'react';
import './index.css';
import Navbar            from './components/Navbar';
import Hero              from './components/Hero';
import About             from './components/About';
import Speakers          from './components/Speakers';
import Tracks            from './components/Tracks';
import Agenda            from './components/Agenda';
import Sponsors          from './components/Sponsors';
import Venue             from './components/Venue';
import Tickets           from './components/Tickets';
import Events            from './components/Events';
import Connect           from './components/Connect';
import Contact           from './components/Contact';
import FAQ               from './components/FAQ';
import Footer            from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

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
        <Hero />
        <About />
        <Speakers />
        <Tracks />
        <Agenda />
        <Sponsors />
        <Venue />
        <Tickets />
        <Events />
        <Connect />
        <Contact />
        <FAQ />
      </main>

      <ScrollToTopButton />
      <div className="checker-strip" />
      <Footer />
    </>
  );
}
