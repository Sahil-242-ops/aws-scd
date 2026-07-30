import { Link } from 'react-router-dom';
import './Sponsors.css';

const SPONSOR_PILLARS = [
  {
    icon: '🎓',
    title: 'EMPOWER REGIONAL TALENT',
    desc: 'Enable hands-on workshops, cloud engineering learning paths, and active developer projects for students in Panipat & Haryana.',
  },
  {
    icon: '🏆',
    title: 'ELEVATE BRAND VISIBILITY',
    desc: 'Gain high-impact exposure across digital platforms, stage backdrops, student badges, marketing flyers, and expo stall areas.',
  },
  {
    icon: '👥',
    title: 'DIRECT RECRUITMENT PIPELINE',
    desc: 'Interact directly with top-tier student builders, developers, and cloud enthusiasts for hiring, internships, and mentoring.',
  },
];

export default function Sponsors() {
  return (
    <section className="section sponsor-section-jet" id="sponsors">
      <div className="wrap">
        <div className="sponsor-grid-container">
          {/* LEFT: Become a Sponsor info & pillars */}
          <div className="sponsor-left-col">
            <div className="jet-tag">
              <span className="jet-dot" />
              05.SPN / BECOME A SPONSOR
            </div>
            
            <h2 className="sponsor-h2">BECOME A SPONSOR</h2>
            <p className="sponsor-subtitle">
              Partner with one of Haryana's largest student-driven cloud conferences. Empower regional talent, showcase your products, and connect with emerging cloud builders.
            </p>

            <div className="sponsor-pillars-list">
              {SPONSOR_PILLARS.map(({ icon, title, desc }) => (
                <div key={title} className="pillar-item-card">
                  <div className="pillar-icon-box">
                    <span className="pillar-icon-symbol">{icon}</span>
                  </div>
                  <div>
                    <h3 className="pillar-title">{title}</h3>
                    <p className="pillar-desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Sponsorship Console Box */}
          <div className="sponsor-right-col">
            <div className="jet-console-card">
              <div className="console-hud-corner tl" />
              <div className="console-hud-corner tr" />
              <div className="console-hud-corner bl" />
              <div className="console-hud-corner br" />

              <div className="console-header-tag">
                PARTNERSHIP CIRCUIT / SCD.2026
              </div>

              <h3 className="console-title">SPONSORSHIP CONSOLE</h3>

              <div className="console-metrics-box">
                <div className="metric-cell">
                  <span className="metric-lbl">TARGET OUTREACH</span>
                  <span className="metric-val">4,000+ Students</span>
                </div>
                <div className="metric-cell">
                  <span className="metric-lbl">EXPECTED ATTENDANCE</span>
                  <span className="metric-val">400+ Builders</span>
                </div>
                <div className="metric-cell">
                  <span className="metric-lbl">KEY TOPICS</span>
                  <span className="metric-val">Cloud, AI, DevOps</span>
                </div>
                <div className="metric-cell">
                  <span className="metric-lbl">VENUE</span>
                  <span className="metric-val">PIET Campus, Panipat</span>
                </div>
              </div>

              <Link to="/sponsors" className="btn-apply-sponsor">
                APPLY TO SPONSOR ↗
              </Link>

              <div className="console-divider">
                <span>OR EMAIL US</span>
              </div>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in&su=Sponsorship%20Enquiry%20-%20AWS%20SCD%20Panipat%202026"
                target="_blank"
                rel="noreferrer"
                className="console-email-btn"
              >
                ✉ aws-sbg@piet.co.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
