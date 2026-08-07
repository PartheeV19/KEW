import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';
import { inspectionTools, qualityCommitments, qualitySteps } from '../data/siteData';

export default function Quality() {
  return (
    <>
      <PageHeader
        label="Quality assurance"
        title="A quality system"
        highlight="customers can understand quickly"
        description="The quality page now reads like a serious manufacturing capability statement instead of a generic template."
        breadcrumb="Quality assurance"
      />

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <AnimateOnScroll className="story-media">
              <img src="/images/quality_inspection.png" alt="Quality inspection process" />
            </AnimateOnScroll>

            <AnimateOnScroll className="story-copy">
              <div className="section-label">Quality policy</div>
              <h2>
                Zero compromise on
                <span> fit, consistency, and traceability</span>
              </h2>
              <p>
                Quality is built into the process from incoming material verification to final lot
                release. The aim is to reduce process variation early and maintain dependable output
                throughout the production run.
              </p>
              <p>
                This clearer presentation helps buyers, engineers, and supplier-quality teams
                understand how inspection discipline supports the parts they are sourcing.
              </p>
              <Link to="/rfq" className="btn btn-primary">
                Request quality-aligned support <i className="fas fa-arrow-right" />
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Inspection flow"
            title="How quality control"
            highlight="moves through production"
            description="A simple visual flow makes the quality discipline feel more credible and less like marketing copy."
          />
          <div className="process-steps stagger-children">
            {qualitySteps.map((step) => (
              <AnimateOnScroll key={step.number}>
                <article className="process-step">
                  <div className="step-number">{step.number}</div>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Inspection instruments"
            title="Tools that support"
            highlight="measurement confidence"
            description="The page now surfaces practical inspection equipment instead of burying it inside dense blocks of text."
          />
          <div className="industries-grid stagger-children">
            {inspectionTools.map((tool) => (
              <AnimateOnScroll key={tool.title}>
                <article className="industry-card">
                  <div className="industry-icon">
                    <i className={`fas ${tool.icon}`} />
                  </div>
                  <h4>{tool.title}</h4>
                  <p>{tool.subtitle}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            label="Assurance commitments"
            title="The quality habits that"
            highlight="protect every batch"
            description="Quality confidence comes from process habits that remain visible and repeatable over time."
          />
          <div className="quality-grid stagger-children">
            {qualityCommitments.map((item) => (
              <AnimateOnScroll key={item.title}>
                <article className="quality-card">
                  <div className="quality-icon">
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
    </>
  );
}
