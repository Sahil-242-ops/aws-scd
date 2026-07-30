import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Speakers from '../components/Speakers';
import Tracks from '../components/Tracks';
import Agenda from '../components/Agenda';
import Sponsors from '../components/Sponsors';
import Tickets from '../components/Tickets';
import Events from '../components/Events';
import Connect from '../components/Connect';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      <About />
      <Speakers />
      <Tracks />
      <Agenda />
      <Sponsors />
      <Tickets />
      <Events />
      <Connect />
      <Contact />
      <FAQ />
    </>
  );
}
