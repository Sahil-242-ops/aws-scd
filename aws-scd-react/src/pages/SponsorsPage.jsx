import Sponsors from '../components/Sponsors';
import { Link } from 'react-router-dom';

export default function SponsorsPage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <Sponsors />
      <section className="section" style={{ background: 'var(--card-2)' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Become a Partner / Sponsor</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 24px' }}>
            Showcase your brand to 500+ top cloud engineering students and AWS practitioners.
          </p>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in&su=Sponsorship%20Enquiry%20-%20AWS%20SCD%20Panipat%202026"
            target="_blank"
            rel="noreferrer"
            className="btn-hero-primary"
          >
            SPONSORSHIP DECK &amp; ENQUIRY →
          </a>
        </div>
      </section>
    </div>
  );
}
