import Venue from '../components/Venue';
import { Link } from 'react-router-dom';

export default function VenuePage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <Venue />
      <section className="section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Need Help Reaching PIET Campus?</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 24px' }}>
            Panipat Institute of Engineering and Technology (PIET) is located on NH-44, Samalkha, Panipat, Haryana.
          </p>
          <Link to="/contact" className="btn-hero-primary">CONTACT ORGANIZERS →</Link>
        </div>
      </section>
    </div>
  );
}
