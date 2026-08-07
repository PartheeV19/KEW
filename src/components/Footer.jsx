import { Link } from 'react-router-dom';
import { company, footerLinks } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-mark">
              <span className="logo-icon">KE</span>
              <div>
                <p className="footer-eyebrow">Precision turned components</p>
                <h3>{company.name}</h3>
              </div>
            </div>
            <p className="footer-copy">
              Reliable manufacturing support for instrumentation, valve, sensor, railway, nuclear,
              and OEM component programs.
            </p>
            <div className="footer-actions">
              <a href={`tel:${company.phones[0].replace(/\s+/g, '')}`}>
                <i className="fas fa-phone-volume" />
                {company.phones[0]}
              </a>
              <a href={`mailto:${company.emails[0]}`}>
                <i className="fas fa-envelope" />
                {company.emails[0]}
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {footerLinks.company.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Product focus</h4>
            <ul>
              {footerLinks.products.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h4>Reach us</h4>
            <div className="footer-contact-item">
              <i className="fas fa-location-dot" />
              <span>{company.location}</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-clock" />
              <span>{company.hours}</span>
            </div>
            <div className="footer-contact-item">
              <i className="fab fa-whatsapp" />
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
            <Link to="/rfq" className="btn btn-secondary btn-sm footer-cta">
              Share your requirement <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{company.name} | All rights reserved.</p>
          <p>Built for precision manufacturing inquiries and repeat industrial programs.</p>
        </div>
      </div>
    </footer>
  );
}
