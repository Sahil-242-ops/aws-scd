import FAQ from '../components/FAQ';
import { Link } from 'react-router-dom';

export default function FAQPage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <FAQ />
      <section className="section" style={{ background: 'var(--card-2)', margin: '40px 0' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Have More Questions?</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 24px' }}>
            Our organizing team is here to assist you with tickets, venue queries, or sponsorship options.
          </p>
          <Link to="/contact" className="btn-hero-primary">
            GET IN TOUCH →
          </Link>
        </div>
      </section>
    </div>
  );
}
