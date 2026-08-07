import AnimateOnScroll from '../components/AnimateOnScroll';
import Counter from '../components/Counter';
import PageHeader from '../components/PageHeader';
import SectionHeader, { CTABanner } from '../components/SectionHeader';
import { manufacturingCapabilities, productionCaps, qualitySteps } from '../data/siteData';

export default function Manufacturing() {
  return (
    <>
      <PageHeader
        label="Manufacturing capabilities"
        title="Production infrastructure"
        highlight="with repeatability in mind"
        description="The manufacturing story now feels sharper, more credible, and easier to review during a supplier evaluation."
        breadcrumb="Manufacturing capabilities"
      />

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <AnimateOnScroll className="story-media">
              <img src="/images/manufacturing_floor.png" alt="Manufacturing floor and machine setup" />
            </AnimateOnScroll>

            <AnimateOnScroll className="story-copy">
              <div className="section-label">Facility overview</div>
              <h2>
                A shop setup built for
                <span> batch discipline and repeat supply</span>
              </h2>
              <p>
                The facility is organized around turned-component manufacturing using PMT Traub
                automatic lathes, inspection support, and workflows designed to maintain lot
                consistency across ongoing production.
              </p>
              <div className="metric-grid compact">
                <div className="metric-card">
                  <Counter count={9} />
                  <span>PMT Traub automatic lathes</span>
                </div>
                <div className="metric-card">
                  <Counter count={25} suffix="+" />
                  <span>Years of operating experience</span>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Capability map"
            title="What the manufacturing"
            highlight="base supports"
            description="The emphasis is on confidence: clear capability signals, less clutter, and better technical readability."
          />
          <div className="quality-grid stagger-children">
            {manufacturingCapabilities.map((capability) => (
              <AnimateOnScroll key={capability.title}>
                <article className="quality-card">
                  <div className="quality-icon">
                    <i className={`fas ${capability.icon}`} />
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{capability.text}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Production realities"
            title="Designed for"
            highlight="practical industrial use"
            description="The capability message is clearer when customers can quickly scan what production looks like in practice."
          />
          <div className="industries-grid stagger-children">
            {productionCaps.map((capability) => (
              <AnimateOnScroll key={capability.title}>
                <article className="industry-card">
                  <div className="industry-icon">
                    <i className={`fas ${capability.icon}`} />
                  </div>
                  <h4>{capability.title}</h4>
                  <p>{capability.subtitle}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            label="Operational workflow"
            title="Production and release"
            highlight="with quality checkpoints"
            description="Capability and quality are closely linked, so the workflow deserves to be visible here as well."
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

      <section className="section section-soft">
        <div className="container">
          <AnimateOnScroll>
            <CTABanner
              title="Want to evaluate fit before placing a repeat order?"
              description="Send us the component requirement, target quantity, and quality expectations, and we can start with a focused discussion."
              buttonText="Request capability review"
            />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
