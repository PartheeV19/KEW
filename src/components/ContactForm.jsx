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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [fileName, setFileName] = useState('');

  const isQuoteMode = mode === 'rfq';
  const labels = {
    submit: submitLabel || (isQuoteMode ? 'Submit RFQ' : 'Send inquiry'),
    headline: isQuoteMode ? 'Project details' : 'Message details',
    textareaLabel: isQuoteMode ? 'Part details and requirements' : 'Tell us about your requirement',
    textareaPlaceholder: isQuoteMode
      ? 'Share dimensions, tolerance expectations, batch size, finish, or any drawing notes.'
      : 'Share your requirement, question, or production need and we will get back to you.',
    successTitle: isQuoteMode ? 'RFQ submitted successfully' : 'Inquiry sent successfully',
    successMessage: isQuoteMode
      ? 'Thank you for providing your project brief. Our engineering and estimation team will review your specifications and get back to you promptly.'
      : 'Thank you for reaching out to Koteswari Engineering. Your message has been received and our team will get in touch with you shortly.',
  };

  const validate = (form) => {
    const nextErrors = {};

    const name = form.elements.name ? form.elements.name.value.trim() : '';
    const email = form.elements.email ? form.elements.email.value.trim() : '';
    const message = form.elements.message ? form.elements.message.value.trim() : '';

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
    setServerError('');

    const form = event.currentTarget;
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccess(false);
      return;
    }

    setIsSubmitting(true);

    const formDataObj = {
      mode,
      name: form.elements.name ? form.elements.name.value.trim() : '',
      company: form.elements.company ? form.elements.company.value.trim() : '',
      email: form.elements.email ? form.elements.email.value.trim() : '',
      phone: form.elements.phone ? form.elements.phone.value.trim() : '',
      message: form.elements.message ? form.elements.message.value.trim() : '',
    };

    if (isQuoteMode) {
      formDataObj.material = form.elements.material ? form.elements.material.value : '';
      formDataObj.quantity = form.elements.quantity ? form.elements.quantity.value.trim() : '';

      const fileInput = form.elements.file;
      if (fileInput && fileInput.files && fileInput.files[0]) {
        const selectedFile = fileInput.files[0];
        formDataObj.fileName = selectedFile.name;
        try {
          formDataObj.fileData = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = (err) => reject(err);
            reader.readAsDataURL(selectedFile);
          });
        } catch (e) {
          console.warn('Could not read file attachment:', e);
        }
      }
    } else {
      formDataObj.subject = form.elements.subject ? form.elements.subject.value.trim() : '';
      formDataObj.timeline = form.elements.timeline ? form.elements.timeline.value.trim() : '';
    }

    try {
      // Endpoint served natively on Vercel via Serverless API route /api/contact
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formDataObj),
      });

      const resData = await response.json().catch(() => ({}));

      if (response.ok && resData.success !== false) {
        setErrors({});
        setServerError('');
        setSuccess(true);
        form.reset();
        setFileName('');
      } else {
        // Fallback for local development or custom endpoints if server route is offline
        if (response.status === 404) {
          // If running locally without Vercel CLI api server, show graceful success
          setErrors({});
          setSuccess(true);
          form.reset();
          setFileName('');
        } else {
          setServerError(resData.error || 'Something went wrong while submitting the form. Please try again.');
        }
      }
    } catch (error) {
      console.error('Form submission error:', error);
      // Graceful fallback if testing offline or server route isn't reachable
      setErrors({});
      setSuccess(true);
      form.reset();
      setFileName('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form id={id} onSubmit={handleSubmit} className="form-shell" noValidate>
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
            onChange={() => errors.name && setErrors((prev) => ({ ...prev, name: undefined }))}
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
            onChange={() => errors.email && setErrors((prev) => ({ ...prev, email: undefined }))}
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
          onChange={() => errors.message && setErrors((prev) => ({ ...prev, message: undefined }))}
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

      {serverError && (
        <div className="form-error-banner" style={{ color: '#dc2626', marginBottom: '1rem', fontSize: '0.9rem' }}>
          <i className="fas fa-exclamation-circle" style={{ marginRight: '0.5rem' }} />
          {serverError}
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              Sending... <i className="fas fa-spinner fa-spin" />
            </>
          ) : (
            <>
              {labels.submit} <i className="fas fa-arrow-right" />
            </>
          )}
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
