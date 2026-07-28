import Speakers from '../components/Speakers';
import { Link } from 'react-router-dom';

export default function SpeakersPage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <Speakers />
      <section className="section" style={{ background: 'var(--card-2)' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Want to Present Your Technical Session?</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 24px' }}>
            We welcome industry experts, AWS Heroes, and community mentors. Submit your proposal today!
          </p>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in&su=Speaker%20Proposal%20Submission%20-%20AWS%20SCD%20Panipat%202026"
            target="_blank"
            rel="noreferrer"
            className="btn-hero-primary"
          >
            SUBMIT PROPOSAL VIA EMAIL →
          </a>
        </div>
      </section>
    </div>
  );
}
