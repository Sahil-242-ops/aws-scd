import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import Speakers from '../components/Speakers';
import Tracks from '../components/Tracks';
import Tickets from '../components/Tickets';
import Events from '../components/Events';
import Connect from '../components/Connect';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';

export default function HomePage() {
  return (
    <>
      <Hero />
      
      {/* Quick Jump / Feature Highlights */}
      <section className="section" style={{ padding: '40px 0', background: 'var(--card-2)' }}>
        <div className="wrap">
          <div className="grid-3">
            <Link to="/speakers" className="feature-card" style={{ display: 'block' }}>
              <div className="num">🎙️ SPEAKERS</div>
              <h3>Keynote &amp; Proposals</h3>
              <p>Meet our AWS Heroes &amp; apply to speak at Community Day.</p>
              <div style={{ marginTop: '12px', color: '#00F0FF', fontWeight: '700', fontSize: '14px' }}>
                Explore Speakers →
              </div>
            </Link>

            <Link to="/agenda" className="feature-card" style={{ display: 'block' }}>
              <div className="num">⚡ SCHEDULE</div>
              <h3>6 Technical Tracks</h3>
              <p>Explore GenAI, DevOps, IaC, Cloud Foundations &amp; Labs.</p>
              <div style={{ marginTop: '12px', color: '#00F0FF', fontWeight: '700', fontSize: '14px' }}>
                View Full Agenda →
              </div>
            </Link>

            <Link to="/tickets" className="feature-card" style={{ display: 'block' }}>
              <div className="num">🎟️ TICKETS</div>
              <h3>Free Student Passes</h3>
              <p>Reserve your free seat on Commudle with instant badge.</p>
              <div style={{ marginTop: '12px', color: '#00F0FF', fontWeight: '700', fontSize: '14px' }}>
                Book Tickets →
              </div>
            </Link>
          </div>
        </div>
      </section>

      <About />
      <Speakers />
      <Tracks />
      <Tickets />
      <Events />
      <Connect />
      <Contact />
      <FAQ />
    </>
  );
}
