import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useCountdown from '../hooks/useCountdown';

const NAV_LINKS = [
  { path: '/',         label: 'HOME' },
  { path: '/about',    label: 'ABOUT' },
  { path: '/speakers', label: 'SPEAKERS' },
  { path: '/agenda',   label: 'AGENDA' },
  { path: '/sponsors', label: 'SPONSORS' },
  { path: '/venue',    label: 'VENUE' },
  { path: '/tickets',  label: 'TICKETS' },
  { path: '/events',   label: 'EVENTS' },
  { path: '/contact',  label: 'CONTACT' },
  { path: '/faq',      label: 'FAQ' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { days, hours, minutes, seconds } = useCountdown();
  const location = useLocation();

  return (
    <header className="site">
      <nav>
        <Link to="/" className="brand-logo">
          <div className="brand-logo-text">
            <span className="title">AWS STUDENT COMMUNITY DAY</span>
            <span className="subtitle">PANIPAT 2026</span>
          </div>
        </Link>

        <ul className="nav-center">
          {NAV_LINKS.map(({ path, label }) => (
            <li key={path}>
              <Link
                to={path}
                className={location.pathname === path ? 'active-nav-link' : ''}
              >
                {label}
              </Link>
            </li>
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

          <Link
            to="/tickets"
            className="btn-buy-nav"
          >
            BUY TICKET
          </Link>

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
        {NAV_LINKS.map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            onClick={() => setMenuOpen(false)}
            className={location.pathname === path ? 'active-nav-link' : ''}
          >
            {label}
          </Link>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px' }}>
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            style={{ width: 'auto', padding: '6px 14px', borderRadius: '20px', fontSize: '14px', gap: '6px', display: 'flex' }}
          >
            <span>{theme === 'dark' ? '☀️ Day Mode' : '🌙 Night Mode'}</span>
          </button>
          <Link
            to="/tickets"
            onClick={() => setMenuOpen(false)}
            style={{ color: '#00F0FF', fontWeight: 'bold' }}
          >
            BUY TICKET →
          </Link>
        </div>
      </div>
    </header>
  );
}
