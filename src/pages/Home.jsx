import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import Counter from '../components/Counter';
import SectionHeader, { CTABanner } from '../components/SectionHeader';
import {
  company,
  heroStats,
  homeHighlights,
  homeIndustries,
  homeProducts,
  homeStats,
  materials,
} from '../data/siteData';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-label">
              <span className="dot" />
              Precision turned component manufacturer | {company.location}
            </div>
            <h1>
              Premium precision for
              <span className="highlight"> industrial components </span>
              that need to perform every time.
            </h1>
            <p className="hero-desc">
              Koteswari Engineering Works manufactures critical turned parts for instrumentation,
              valves, sensors, railway systems, nuclear applications, and general engineering OEMs.
            </p>
            <div className="hero-btns">
              <Link to="/rfq" className="btn btn-primary btn-lg">
                Start your RFQ <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/products" className="btn btn-secondary btn-lg">
                Explore product categories <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hero-proof">
              {heroStats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <Counter count={stat.count} suffix={stat.suffix || ''} />
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <AnimateOnScroll className="hero-visual">
            <div className="hero-visual-card">
              <div className="hero-visual-top">
                <span>Production snapshot</span>
                <strong>Repeatable quality for high-attention components</strong>
              </div>
              <div className="hero-visual-frame">
                <img src="/images/hero_banner.png" alt="Precision manufacturing operations" />
              </div>
              <div className="hero-visual-bottom">
                <div>
                  <span>Capabilities</span>
                  <strong>PMT Traub turning, inspection, repeat production</strong>
                </div>
                <div>
                  <span>Industries</span>
                  <strong>Instrumentation, rail, nuclear, OEM</strong>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section section-overlap">
        <div className="container">
          <div className="feature-grid stagger-children">
            {homeHighlights.map((item) => (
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

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <AnimateOnScroll className="story-media">
              <img src="/images/about_company.png" alt="Koteswari Engineering Works facility" />
              <div className="experience-badge">
                <div className="number">25+</div>
                <div className="label">Years of trusted manufacturing support</div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll className="story-copy">
              <div className="section-label">Why customers stay</div>
              <h2>
                Practical engineering support with a
                <span> premium delivery mindset</span>
              </h2>
              <p>
                We work best with customers who value drawing accuracy, process discipline, reliable
                communication, and repeatable output. The focus is not only on making parts, but on
                making production easier to trust.
              </p>
              <p>
                From stainless instrumentation fittings to application-specific industrial hardware,
                the process is shaped around quality control, material fit, and dependable execution.
              </p>
              <div className="story-points">
                <div>9-machine PMT Traub setup for repeat production</div>
                <div>Inspection-backed workflows for critical dimensions</div>
                <div>Responsive support from quote through dispatch</div>
              </div>
              <Link to="/about" className="btn btn-secondary">
                Learn more about the company <i className="fas fa-arrow-right" />
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Product range"
            title="Core"
            highlight="component categories"
            description="A focused range of turned products built for quality-critical industrial use."
          />
          <div className="products-grid stagger-children">
            {homeProducts.map((product) => (
              <AnimateOnScroll key={product.title}>
                <article className="product-card">
                  <div className="product-card-image">
                    <img src={product.image} alt={product.title} loading="lazy" />
                  </div>
                  <div className="product-card-body">
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <div className="items-list">
                      {product.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <Link to="/products" className="card-link">
                      View category details <i className="fas fa-arrow-right" />
                    </Link>
                  </div>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Operating metrics"
            title="Built for"
            highlight="serious production discussions"
            description="The fundamentals customers look for when they evaluate a precision manufacturing partner."
          />
          <div className="stats-grid stagger-children">
            {homeStats.map((stat) => (
              <AnimateOnScroll key={stat.label}>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className={`fas ${stat.icon}`} />
                  </div>
                  <Counter count={stat.count} suffix={stat.suffix || ''} />
                  <div className="stat-label">{stat.label}</div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            label="Industries served"
            title="Applications where"
            highlight="precision has consequences"
            description="We support sectors where component accuracy, material choice, and repeat consistency are essential."
          />
          <div className="industries-grid stagger-children">
            {homeIndustries.map((industry) => (
              <AnimateOnScroll key={industry.title}>
                <article className="industry-card">
                  <div className="industry-icon">
                    <i className={`fas ${industry.icon}`} />
                  </div>
                  <h4>{industry.title}</h4>
                  <p>{industry.subtitle}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Material capability"
            title="Engineering materials we"
            highlight="machine regularly"
            description="Material familiarity that supports both drawing compliance and manufacturing confidence."
          />
          <div className="materials-list stagger-children">
            {materials.map((material) => (
              <AnimateOnScroll key={material}>
                <div className="material-tag">{material}</div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <AnimateOnScroll>
            <CTABanner
              title="Need a quote for a turned component program?"
              description="Send your drawing, quantity, material, and timeline. We will help structure the next step quickly."
              buttonText="Request a quote"
              secondaryText="Best results come with part drawings, tolerance notes, and expected production volumes."
            />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
