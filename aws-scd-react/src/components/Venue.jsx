export default function Venue() {
  return (
    <section className="section" id="venue">
      <div className="wrap">
        <div className="section-tag">06 · LOCATION</div>
        <div className="section-head">
          <h2>Venue Details</h2>
        </div>
        <div className="feature-card" style={{ padding: '40px', borderLeftColor: '#00F0FF' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>PIET Campus, Panipat</h3>
          <p style={{ fontSize: '16px', color: 'var(--white)' }}>
            Panipat Institute of Engineering &amp; Technology, NH-44, Samalkha, Panipat, Haryana 132102
          </p>
          <p style={{ marginTop: '12px' }}>
            Registered attendees receive direct navigation pins, travel notes, and check-in updates by email.
          </p>
        </div>
      </div>
    </section>
  );
}
