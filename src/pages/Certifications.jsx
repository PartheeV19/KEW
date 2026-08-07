import AnimateOnScroll from '../components/AnimateOnScroll';
import PageHeader from '../components/PageHeader';
import SectionHeader, { CTABanner } from '../components/SectionHeader';
import { certifications } from '../data/siteData';

export default function Certifications() {
  return (
    <>
      <PageHeader
        label="Standards and compliance"
        title="Quality standards"
        highlight="presented with clarity"
        description="This page is now more credible, easier to scan, and better aligned with what procurement and quality teams expect to review."
        breadcrumb="Certifications"
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Compliance profile"
            title="Documents and standards that"
            highlight="support customer trust"
            description="A premium presentation works best when it removes guesswork and highlights the supporting quality framework directly."
          />
          <div className="feature-grid stagger-children">
            {certifications.map((item) => (
              <AnimateOnScroll key={item.title}>
                <article className="feature-card">
                  <div className="feature-icon">
                    <i className={`fas ${item.icon}`} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <AnimateOnScroll>
            <CTABanner
              title="Need standard-specific documentation for an active project?"
              description="Tell us the component category, documentation need, and order context so we can respond with the right quality information."
              buttonText="Contact the team"
              buttonLink="/contact"
            />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
