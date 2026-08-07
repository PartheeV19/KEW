import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { company, navLinks } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container navbar-shell">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="logo-icon">KE</span>
          <span className="logo-text">
            <span className="company-name">{company.shortName}</span>
            <span className="company-tagline">{company.tagline}</span>
          </span>
        </Link>

        <div className={`nav-menu${menuOpen ? ' active' : ''}`}>
          <div className="nav-links">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <a href={`tel:${company.phones[0].replace(/\s+/g, '')}`} className="nav-contact-chip" onClick={closeMenu}>
              <i className="fas fa-phone-volume" />
              <span>{company.phones[0]}</span>
            </a>
            <Link to="/rfq" className="btn btn-primary btn-sm" onClick={closeMenu}>
              Request Quote <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>

        <button
          className={`hamburger${menuOpen ? ' active' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
