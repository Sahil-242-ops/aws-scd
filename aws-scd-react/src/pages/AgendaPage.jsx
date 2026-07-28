import Tracks from '../components/Tracks';
import Agenda from '../components/Agenda';
import { Link } from 'react-router-dom';

export default function AgendaPage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <Tracks />
      <Agenda />
      <section className="section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Don't Miss Out on Hands-on Cloud Labs</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 24px' }}>
            Get verified Credly badges, certificates, and direct cloud mentor guidance.
          </p>
          <Link to="/tickets" className="btn-hero-primary">RESERVE YOUR PASS →</Link>
        </div>
      </section>
    </div>
  );
}
