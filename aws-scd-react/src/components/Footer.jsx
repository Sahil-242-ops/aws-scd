const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#speakers', label: 'Speakers' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#sponsors', label: 'Sponsors' },
  { href: '#venue', label: 'Venue' },
  { href: '#events', label: 'Events' },
  { href: '#connect', label: 'Connect' },
  { href: '#contact-form', label: 'Contact' },
  { href: '#faq', label: 'FAQ' },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-flex">
          <div className="footer-col" style={{ maxWidth: '320px' }}>
            <div className="brand-logo" style={{ marginBottom: '12px' }}>
              <div className="brand-logo-text">
                <span className="title" style={{ fontSize: '18px' }}>AWS STUDENT COMMUNITY DAY</span>
                <span className="subtitle">PANIPAT 2026</span>
              </div>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '13.5px' }}>
              A community-led, student-run cloud conference. Independent volunteer event.
            </p>
          </div>

          <div className="footer-col">
            <h5>NAVIGATION</h5>
            <ul>
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>CONTACT US</h5>
            <ul>
              <li>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in" target="_blank" rel="noreferrer">
                  aws-sbg@piet.co.in
                </a>
              </li>
              <li>
                <a href="https://www.commudle.com/communities/aws-student-builder-group-piet" target="_blank" rel="noreferrer">
                  Register on Commudle
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 AWS Student Community Day Panipat. Organised by student volunteers.
        </div>
      </div>
    </footer>
  );
}
