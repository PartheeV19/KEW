import AnimateOnScroll from '../components/AnimateOnScroll';
import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import { company, contactCards } from '../data/siteData';

export default function Contact() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Start a better"
        highlight="manufacturing conversation"
        description="The contact experience is now cleaner, calmer, and easier for serious buyers or engineers to act on."
        breadcrumb="Contact"
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid stagger-children">
            {contactCards.map((card) => (
              <AnimateOnScroll key={card.title}>
                <article className="contact-card">
                  <div className="contact-icon">
                    <i className={`fas ${card.icon}`} />
                  </div>
                  <h3>{card.title}</h3>
                  <div className="contact-lines">
                    {card.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </article>
              </AnimateOnScroll>
            ))}
          </div>

          <div className="contact-layout">
            <AnimateOnScroll className="contact-form-panel">
              <div className="panel-heading">
                <div className="section-label">Send your inquiry</div>
                <h2>Tell us what you need</h2>
                <p>
                  Share the requirement, timeline, or component challenge and we will have a much
                  better starting point for the discussion.
                </p>
              </div>
              <ContactForm id="contact-form" />
            </AnimateOnScroll>

            <AnimateOnScroll className="visit-card">
              <div className="visit-card-media">
                <img src="/images/manufacturing_floor.png" alt="Manufacturing floor at Koteswari Engineering Works" />
              </div>
              <div className="visit-card-copy">
                <div className="section-label">Visit and review</div>
                <h3>Plan a facility discussion</h3>
                <p>
                  For active sourcing or qualification programs, a direct conversation around
                  drawings, materials, and production expectations usually creates the fastest path.
                </p>
                <div className="visit-points">
                  <div>Location: {company.location}</div>
                  <div>Hours: {company.hours}</div>
                  <div>Primary email: {company.emails[0]}</div>
                </div>
                <a href={`mailto:${company.emails[0]}`} className="btn btn-secondary">
                  Email the team <i className="fas fa-arrow-right" />
                </a>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
