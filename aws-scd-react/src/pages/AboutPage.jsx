import About from '../components/About';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <About />
      <section className="section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Ready to Learn &amp; Build on AWS?</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 24px' }}>
            Join 500+ students and cloud developers at PIET Campus, Panipat on September 2, 2026.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/tickets" className="btn-hero-primary">BOOK FREE PASS →</Link>
            <Link to="/speakers" className="btn-hero-secondary">VIEW SPEAKERS →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
