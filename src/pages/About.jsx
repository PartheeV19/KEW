import AnimateOnScroll from '../components/AnimateOnScroll';
import PageHeader from '../components/PageHeader';
import SectionHeader, { CTABanner } from '../components/SectionHeader';
import { aboutValues, whyChooseUs } from '../data/siteData';

export default function About() {
  return (
    <>
      <PageHeader
        label="About Koteswari Engineering"
        title="A precision partner"
        highlight="built on consistency"
        description="Decades of turned-component manufacturing experience shaped into a cleaner, more dependable customer experience."
        breadcrumb="About"
      />

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <AnimateOnScroll className="story-media">
              <img src="/images/about_company.png" alt="Koteswari Engineering Works manufacturing setup" />
              <div className="experience-badge">
                <div className="number">25+</div>
                <div className="label">Years of production experience</div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll className="story-copy">
              <div className="section-label">Our story</div>
              <h2>
                Manufacturing discipline that customers can
                <span> build repeat orders around</span>
              </h2>
              <p>
                Koteswari Engineering Works manufactures precision turned components for industries
                that cannot afford unreliable batches, vague communication, or inconsistent process
                control. The shop is designed around dependable execution, not visual noise.
              </p>
              <p>
                Our work spans instrumentation components, valve parts, sensor hardware, railway
                fittings, nuclear-grade turned components, and general engineering specials produced
                to customer drawings.
              </p>
              <p>
                The result is a company profile that feels straightforward, technically grounded, and
                easier to trust at both the quote stage and the production stage.
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Operating principles"
            title="What defines the way"
            highlight="we work"
            description="A premium manufacturing experience is not only about appearance. It is about clarity, process, and follow-through."
          />
          <div className="feature-grid stagger-children">
            {aboutValues.map((value) => (
              <AnimateOnScroll key={value.title}>
                <article className="feature-card">
                  <div className="feature-icon">
                    <i className={`fas ${value.icon}`} />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Why customers choose us"
            title="Capability with a"
            highlight="stronger delivery standard"
            description="These strengths shape both the manufacturing output and the overall customer experience."
          />
          <div className="quality-grid stagger-children">
            {whyChooseUs.map((item) => (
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

      <section className="section section-soft">
        <div className="container">
          <AnimateOnScroll>
            <CTABanner
              title="Looking for a manufacturing partner you can keep for the long term?"
              description="If the goal is stable quality, clear technical discussion, and dependable repeat production, we should talk."
              buttonText="Start the conversation"
              buttonLink="/contact"
            />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
