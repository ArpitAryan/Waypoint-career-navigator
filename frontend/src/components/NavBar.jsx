import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Resume', to: '/' },
  { label: 'Gaps', to: '/gaps' },
  { label: 'Roadmap', to: '/roadmap' },
  { label: 'Interview', to: '/interview' },
  { label: 'Progress', to: '/dashboard' },
  { label: 'Log in', to: '/login' },
];

export default function NavBar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  function isLinkActive(to) {
    if (to === '/') return pathname === '/';
    if (to === '/interview') return pathname === '/interview' || pathname === '/report';
    return pathname === to;
  }

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Primary">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          Waypoint
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <ul
          id="primary-navigation"
          className={`navbar-links${menuOpen ? ' navbar-links--open' : ''}`}
        >
          {NAV_ITEMS.map((item) => {
            const active = isLinkActive(item.to);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`navbar-link${active ? ' navbar-link--active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
