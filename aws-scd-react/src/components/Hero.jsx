import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      {/* Background Video */}
      <div className="video-bg-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="video-bg-media"
          poster="https://assets.mixkit.co/videos/preview/mixkit-formula-one-race-car-driving-fast-41584-large.mp4"
        >
          <source src="/make_fighter_jet_video_fly_in.mp4" type="video/mp4" />
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay" />
      </div>

      <div className="wrap" style={{ width: '100%' }}>
        <div className="hero-grid">
          {/* LEFT: Headline + CTA */}
          <div>
            <div className="eyebrow">
              <span className="dot" />
              AWS STUDENT COMMUNITY DAY
            </div>

            <h1 className="hero-h1">
              AWS STUDENT<br />COMMUNITY DAY<br />
              <span className="accent">PANIPAT 2026</span>
            </h1>

            <div className="hero-tagline">
              <h3>THE LARGEST STUDENT-LED CLOUD EVENT IN HARYANA REGION</h3>
            </div>

            <p className="hero-desc">
              <strong>AWS Student Community Day Panipat 2026</strong> is the largest student-led cloud
              gathering in Haryana, bringing together students, developers, AWS Heroes, Community Builders,
              and industry experts under one roof. Supported by the global AWS community, the event offers
              cutting-edge cloud learning, inspiring technical sessions, and valuable networking opportunities.
            </p>

            <div className="hero-actions">
              <Link to="/tickets" className="btn-hero-primary">
                BUY TICKET
              </Link>
              <a href="#agenda" className="btn-hero-secondary">VIEW AGENDA</a>
            </div>
          </div>

          {/* RIGHT: Event Info */}
          <div>
            <div className="hero-info-stack">
              <div className="info-box-item">
                <span className="lbl">📅 DATE</span>
                <span className="val">02 September 2026</span>
              </div>
              <div className="info-box-item">
                <span className="lbl">⚡ START TIME</span>
                <span className="val">09:00 AM IST</span>
              </div>
              <div className="info-box-item">
                <span className="lbl">🎯 VENUE</span>
                <span className="val">PIET Campus, Panipat</span>
                <div style={{ marginTop: '6px', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace" }}>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Panipat+Institute+of+Engineering+and+Technology+Samalkha+Panipat"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#00F0FF', fontWeight: '700', textDecoration: 'underline' }}
                  >
                    GOOGLE MAPS
                  </a>
                  <span style={{ color: 'var(--muted)', margin: '0 8px' }}>|</span>
                  <a
                    href="https://maps.apple.com/?q=Panipat+Institute+of+Engineering+and+Technology+Samalkha+Panipat"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#00F0FF', fontWeight: '700', textDecoration: 'underline' }}
                  >
                    APPLE MAPS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
