import AnimateOnScroll from '../components/AnimateOnScroll';
import PageHeader from '../components/PageHeader';
import SectionHeader, { CTABanner } from '../components/SectionHeader';
import { materials, productCategories } from '../data/siteData';

function ProductSection({ category }) {
  return (
    <AnimateOnScroll>
      <article className={`product-showcase${category.imageFirst ? '' : ' reverse'}`} id={category.id}>
        <div className="product-showcase-media">
          <img src={category.image} alt={category.title} loading="lazy" />
        </div>
        <div className="product-showcase-copy">
          <div className="section-label">Category</div>
          <h2>
            <i className={`fas ${category.icon}`} /> {category.title}
          </h2>
          <p>{category.description}</p>
          <div className="stack-list">
            {category.items.map((item) => (
              <div className="stack-item" key={item.title}>
                <div className="infra-icon">
                  <i className={`fas ${item.icon}`} />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </AnimateOnScroll>
  );
}

export default function Products() {
  return (
    <>
      <PageHeader
        label="Product portfolio"
        title="Turned component"
        highlight="categories"
        description="A more focused and premium product presentation built around the parts customers actually need to evaluate."
        breadcrumb="Products"
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Product focus"
            title="Industrial components for"
            highlight="specific applications"
            description="Each category is built for industries where material behavior, fit, and repeatability matter."
          />

          <div className="product-showcase-list">
            {productCategories.map((category) => (
              <ProductSection key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            label="Material capability"
            title="Materials we machine for"
            highlight="production programs"
            description="Material familiarity is part of the value proposition, especially when parts move into repeat supply."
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
              title="Do you need a custom part outside these standard categories?"
              description="We also manufacture drawing-based specials for OEM, process, transport, and quality-critical engineering applications."
              buttonText="Request a custom quote"
            />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
