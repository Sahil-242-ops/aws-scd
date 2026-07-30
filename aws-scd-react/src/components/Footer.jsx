import { Link } from 'react-router-dom';

const FOOTER_NAV = [
  { path: '/about',    label: 'ABOUT' },
  { path: '/agenda',   label: 'AGENDA' },
  { path: '/speakers', label: 'SPEAKERS' },
  { path: '/tickets',  label: 'TICKETS' },
  { path: '/sponsors', label: 'SPONSORS' },
  { path: '/venue',    label: 'VENUE' },
  { path: '/events',   label: 'EVENTS' },
  { path: '/contact',  label: 'CONNECT' },
  { path: '/faq',      label: 'FAQ' },
];

const SOCIAL_LINKS = [
  { label: 'LINKEDIN',  href: 'https://www.linkedin.com/company/aws-student-builder-group-piet/' },
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/aws_sbg_piet?igsh=MThwN2ZnMDNqOWZicg==' },
  { label: 'WHATSAPP',  href: 'https://chat.whatsapp.com/EmUhEaFVULDGS1MittXxKt' },
  { label: 'MEETUP',    href: 'https://www.meetup.com/aws-sbg-at-panipat-institute-of-engineering-and-tech' },
  { label: 'COMMUDLE',  href: 'https://www.commudle.com/communities/aws-student-builder-group-piet' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        {/* Top Horizontal Nav Links Strip */}
        <div className="footer-top-nav">
          {FOOTER_NAV.map(({ path, label }) => (
            <Link key={path} to={path} className="footer-nav-link">
              {label}
            </Link>
          ))}
        </div>

        {/* Main Footer Grid */}
        <div className="footer-main-grid">
          {/* Left Column: Brand & Tagline & Email */}
          <div className="footer-left-col">
            <h2 className="footer-brand-title">
              AWS SCD<br />PANIPAT 2026.
            </h2>
            <p className="footer-brand-sub">
              Powering the next generation of cloud innovators. See You At The Starting Grid.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in"
              target="_blank"
              rel="noreferrer"
              className="footer-email-link"
            >
              ✉ aws-sbg@piet.co.in
            </a>
          </div>

          {/* Right Column: Social Links Only (No personal phone contacts) */}
          <div className="footer-right-col">
            <div className="footer-group">
              <h5 className="footer-group-title">SOCIAL</h5>
              <div className="footer-social-list">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-item"
                  >
                    ↗ {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom-bar">
          © 2026 AWS STUDENT BUILDER GROUP. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
