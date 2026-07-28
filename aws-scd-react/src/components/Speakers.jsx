const SPEAKERS = [
  { label: 'KEYNOTE SPEAKER', name: 'To Be Announced', desc: 'Confirmed AWS Heroes & Industry Leaders will appear here.' },
  { label: 'KEYNOTE SPEAKER', name: 'To Be Announced', desc: 'Confirmed AWS Heroes & Industry Leaders will appear here.' },
  { label: 'KEYNOTE SPEAKER', name: 'To Be Announced', desc: 'Confirmed AWS Heroes & Industry Leaders will appear here.' },
  { label: 'KEYNOTE SPEAKER', name: 'To Be Announced', desc: 'Confirmed AWS Heroes & Industry Leaders will appear here.' },
];

export default function Speakers() {
  const emailLink = 'https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in&su=Speaker%20Proposal%20Submission%20-%20AWS%20SCD%20Panipat%202026';

  return (
    <section className="section" id="speakers">
      <div className="wrap">
        <div className="section-tag">02 · SPEAKERS &amp; HEROES</div>
        <div className="section-head">
          <h2>Keynote Speakers</h2>
          <p>AWS Heroes, Community Builders, and tech leads sharing real-world cloud expertise.</p>
        </div>

        {/* SPEAKERS GRID + SPEAKER PROPOSAL CARD SIDE-BY-SIDE */}
        <div className="speakers-proposal-layout">
          <div className="speakers-grid-container">
            <div className="grid-2">
              {SPEAKERS.map(({ label, name, desc }, i) => (
                <div className="feature-card" key={i}>
                  <div className="num">{label}</div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SPEAKER PROPOSAL CARD */}
          <div className="speaker-proposal-card">
            <div className="speaker-proposal-header">
              <div className="speaker-proposal-icon">🎙️</div>
              <div className="speaker-proposal-title-box">
                <h3>Speaker Proposal</h3>
                <p>Share your expertise with our community</p>
              </div>
            </div>

            <div>
              <div className="speaker-proposal-section-title">What we're looking for:</div>
              <ul className="speaker-proposal-list">
                <li>Industry professionals with AWS expertise</li>
                <li>Technical talks on cloud computing topics</li>
                <li>Career guidance and mentorship sessions</li>
                <li>Workshop facilitation and hands-on training</li>
              </ul>
            </div>

            <div className="speaker-proposal-meta-row">
              <div className="speaker-proposal-meta-item">
                <span>👥</span> Reach 700+ students
              </div>
              <div className="speaker-proposal-meta-item">
                <span>🎗️</span> Certificate provided
              </div>
            </div>

            <a
              href={emailLink}
              target="_blank"
              rel="noreferrer"
              className="btn-speaker-proposal"
            >
              Apply as Speaker →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
