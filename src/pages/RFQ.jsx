import AnimateOnScroll from '../components/AnimateOnScroll';
import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import { quoteChecklist } from '../data/siteData';

export default function RFQ() {
  return (
    <>
      <PageHeader
        label="Request for quote"
        title="A cleaner RFQ"
        highlight="experience for serious buyers"
        description="The RFQ page now guides users toward the technical details that actually improve quote quality."
        breadcrumb="RFQ"
      />

      <section className="section">
        <div className="container">
          <div className="quote-layout">
            <AnimateOnScroll className="quote-form-panel">
              <div className="panel-heading">
                <div className="section-label">Share your project</div>
                <h2>Submit part details for review</h2>
                <p>
                  The more specific the drawing, material, quantity, and tolerance information, the
                  more useful the initial quote discussion will be.
                </p>
              </div>
              <ContactForm id="rfq-form" mode="rfq" submitLabel="Submit request" />
            </AnimateOnScroll>

            <AnimateOnScroll className="quote-sidebar">
              <div className="quote-side-card">
                <div className="section-label">What to include</div>
                <h3>For the best quote response, share:</h3>
                <div className="checklist">
                  {quoteChecklist.map((item) => (
                    <div className="checklist-item" key={item}>
                      <i className="fas fa-check" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="quote-side-card accent">
                <div className="section-label">Why this helps</div>
                <h3>Better input creates faster commercial clarity.</h3>
                <p>
                  A stronger RFQ structure reduces back-and-forth, improves technical understanding,
                  and makes supplier evaluation feel more professional from the very first step.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
