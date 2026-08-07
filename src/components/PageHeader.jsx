import { Link } from 'react-router-dom';

export default function PageHeader({ label, title, highlight, description, breadcrumb }) {
  return (
    <section className="page-header">
      <div className="container page-header-shell">
        <div className="page-header-copy">
          {label && <div className="section-label">{label}</div>}
          <h1>
            {title} {highlight && <span>{highlight}</span>}
          </h1>
          {description && <p>{description}</p>}
          {breadcrumb && (
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>{breadcrumb}</span>
            </div>
          )}
        </div>
        <div className="page-header-panel">
          <div className="page-header-card">
            <span>Built for</span>
            <strong>critical tolerance, repeat production, and dependable support</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
