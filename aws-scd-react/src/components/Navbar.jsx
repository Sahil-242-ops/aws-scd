import { useState } from 'react';
import useCountdown from '../hooks/useCountdown';

const NAV_LINKS = [
  { href: '#home',         label: 'HOME' },
  { href: '#about',        label: 'ABOUT' },
  { href: '#speakers',     label: 'SPEAKERS' },
  { href: '#agenda',       label: 'AGENDA' },
  { href: '#sponsors',     label: 'SPONSORS' },
  { href: '#venue',        label: 'VENUE' },
  { href: '#events',       label: 'EVENTS' },
  { href: '#connect',      label: 'CONNECT' },
  { href: '#contact-form', label: 'CONTACT' },
  { href: '#faq',          label: 'FAQ' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { days, hours, minutes, seconds } = useCountdown();

  return (
    <header className="site" id="home">
      <nav>
        <div className="brand-logo">
          <div className="brand-logo-text">
            <span className="title">AWS STUDENT COMMUNITY DAY</span>
            <span className="subtitle">PANIPAT 2026</span>
          </div>
        </div>

        <ul className="nav-center">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>

        <div className="header-right">
          <div className="header-cd">
            <div className="header-cd-item">
              <div className="val">{days}</div>
              <div className="lbl">DAYS</div>
            </div>
            <div className="header-cd-item">
              <div className="val">{hours}</div>
              <div className="lbl">HRS</div>
            </div>
            <div className="header-cd-item">
              <div className="val">{minutes}</div>
              <div className="lbl">MIN</div>
            </div>
            <div className="header-cd-item">
              <div className="val">{seconds}</div>
              <div className="lbl">SEC</div>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            title={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <a
            href="https://www.commudle.com/communities/aws-student-builder-group-piet"
            target="_blank"
            rel="noreferrer"
            className="btn-buy-nav"
          >
            BUY TICKET
          </a>

          <button
            className="hamburger"
            id="hamburgerBtn"
            aria-label="Open Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            style={{ touchAction: 'manipulation' }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px' }}>
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            style={{ width: 'auto', padding: '6px 14px', borderRadius: '20px', fontSize: '14px', gap: '6px', display: 'flex' }}
          >
            <span>{theme === 'dark' ? '☀️ Day Mode' : '🌙 Night Mode'}</span>
          </button>
          <a
            href="https://www.commudle.com/communities/aws-student-builder-group-piet"
            target="_blank"
            rel="noreferrer"
            style={{ color: '#00F0FF' }}
          >
            BUY TICKET →
          </a>
        </div>
      </div>
    </header>
  );
}
