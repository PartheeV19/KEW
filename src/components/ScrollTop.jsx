import { useEffect, useState } from 'react';
import { WHATSAPP_URL } from '../data/siteData';

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="floating-actions">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp" />
        <span>WhatsApp</span>
      </a>
      <button
        className={`scroll-top${visible ? ' visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        type="button"
      >
        <i className="fas fa-chevron-up" />
      </button>
    </div>
  );
}
