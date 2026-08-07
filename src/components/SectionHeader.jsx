import { Link } from 'react-router-dom';

export default function SectionHeader({
  label,
  title,
  highlight,
  description,
  center,
  kicker,
}) {
  return (
    <div className={`section-header${center ? ' text-center' : ''}`}>
      {label && <div className="section-label">{label}</div>}
      <h2>
        {title} {highlight && <span>{highlight}</span>}
      </h2>
      {description && <p>{description}</p>}
      {kicker && <div className="section-kicker">{kicker}</div>}
    </div>
  );
}

export function CTABanner({
  title,
  description,
  buttonText,
  buttonLink = '/rfq',
  secondaryText,
}) {
  return (
    <div className="cta-banner">
      <div>
        <div className="section-label">Start a conversation</div>
        <h2>{title}</h2>
        <p>{description}</p>
        {secondaryText && <div className="cta-note">{secondaryText}</div>}
      </div>
      <Link to={buttonLink} className="btn btn-primary btn-lg">
        {buttonText} <i className="fas fa-arrow-right" />
      </Link>
    </div>
  );
}
