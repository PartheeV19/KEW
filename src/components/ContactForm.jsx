import { useState } from 'react';

const materialOptions = [
  'Select material',
  'SS304',
  'SS316 / SS316L',
  'Brass',
  'Aluminum',
  'Mild Steel',
  'EN Series Steel',
  'Special Alloy',
];

export default function ContactForm({
  id = 'contact-form',
  mode = 'contact',
  submitLabel,
}) {
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');

  const isQuoteMode = mode === 'rfq';
  const labels = {
    submit: submitLabel || (isQuoteMode ? 'Submit RFQ' : 'Send inquiry'),
    headline: isQuoteMode ? 'Project details' : 'Message details',
    textareaLabel: isQuoteMode ? 'Part details and requirements' : 'Tell us about your requirement',
    textareaPlaceholder: isQuoteMode
      ? 'Share dimensions, tolerance expectations, batch size, finish, or any drawing notes.'
      : 'Share your requirement, question, or production need and we will get back to you.',
    successTitle: isQuoteMode ? 'RFQ draft prepared' : 'Inquiry captured',
    successMessage: isQuoteMode
      ? 'Your project brief is ready for follow-up. Connect the form to your preferred inbox or CRM when you are ready.'
      : 'Your message details were validated successfully. You can wire this form to email, CRM, or backend submission next.',
  };

  const validate = (form) => {
    const nextErrors = {};

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name) nextErrors.name = 'Please enter your name.';
    if (!email) {
      nextErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please use a valid email address.';
    }

    if (!message) nextErrors.message = 'Please share the requirement details.';

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccess(false);
      return;
    }

    // TODO: Replace with your actual form submission endpoint (e.g., Formspree URL)
    const formEndpoint = 'https://formspree.io/f/YOUR_FORM_ID'; 
    
    try {
      /* Uncomment this block when you have your endpoint ready
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Form submission failed');
      }
      */
      
      setErrors({});
      setSuccess(true);
      form.reset();
      setFileName('');
    } catch (error) {
      console.error("Form submission error", error);
      // Handle error state if necessary
    }
  };

  return (
    <form id={id} onSubmit={handleSubmit} className="form-shell">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${id}-name`}>
            Full name <span className="required">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            className={`form-control${errors.name ? ' error' : ''}`}
            placeholder="Your full name"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={`${id}-company`}>Company</label>
          <input
            id={`${id}-company`}
            name="company"
            type="text"
            className="form-control"
            placeholder="Company or organization"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${id}-email`}>
            Email <span className="required">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            className={`form-control${errors.email ? ' error' : ''}`}
            placeholder="name@company.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={`${id}-phone`}>Phone</label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            className="form-control"
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
      </div>

      <div className="form-row">
        {isQuoteMode ? (
          <>
            <div className="form-group">
              <label htmlFor={`${id}-material`}>Material</label>
              <select id={`${id}-material`} name="material" className="form-control">
                {materialOptions.map((option) => (
                  <option key={option} value={option === 'Select material' ? '' : option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor={`${id}-quantity`}>Batch size or annual volume</label>
              <input
                id={`${id}-quantity`}
                name="quantity"
                type="text"
                className="form-control"
                placeholder="Example: 5,000 pcs per lot"
              />
            </div>
          </>
        ) : (
          <>
            <div className="form-group">
              <label htmlFor={`${id}-subject`}>Subject</label>
              <input
                id={`${id}-subject`}
                name="subject"
                type="text"
                className="form-control"
                placeholder="What would you like to discuss?"
              />
            </div>
            <div className="form-group">
              <label htmlFor={`${id}-timeline`}>Required timeline</label>
              <input
                id={`${id}-timeline`}
                name="timeline"
                type="text"
                className="form-control"
                placeholder="Example: First lot in 3 weeks"
              />
            </div>
          </>
        )}
      </div>

      <div className="form-group">
        <label htmlFor={`${id}-message`}>
          {labels.textareaLabel} <span className="required">*</span>
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          className={`form-control${errors.message ? ' error' : ''}`}
          placeholder={labels.textareaPlaceholder}
        />
        {errors.message && <span className="form-error">{errors.message}</span>}
      </div>

      {isQuoteMode && (
        <div className="form-group">
          <label htmlFor={`${id}-file`}>Drawing or reference file</label>
          <label className="file-upload" htmlFor={`${id}-file`}>
            <span className="upload-icon">
              <i className="fas fa-cloud-arrow-up" />
            </span>
            <strong>Upload PDF, DWG, DXF, JPG, or PNG</strong>
            <span className="file-label">
              {fileName || 'Optional. Share a drawing or image reference to speed up the review.'}
            </span>
          </label>
          <input
            id={`${id}-file`}
            name="file"
            type="file"
            accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png"
            onChange={(event) => setFileName(event.target.files?.[0]?.name || '')}
          />
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg">
          {labels.submit} <i className="fas fa-arrow-right" />
        </button>
        <p className="form-note">
          {isQuoteMode
            ? 'Share as much technical context as you can for a faster and more accurate quote review.'
            : 'A clear requirement note helps us route your message to the right production or commercial contact.'}
        </p>
      </div>

      {success && (
        <div className="form-success">
          <div className="form-success-inner">
            <div className="success-icon">
              <i className="fas fa-check" />
            </div>
            <h3>{labels.successTitle}</h3>
            <p>{labels.successMessage}</p>
          </div>
        </div>
      )}
    </form>
  );
}
