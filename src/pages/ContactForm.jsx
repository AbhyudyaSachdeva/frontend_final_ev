import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  category: "",
  message: "",
  rating: 0,
  newsletter: false,
};

const RATING_LABELS = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

function validateForm(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = values.name.trim()
      ? "Name must be at least 2 characters."
      : "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.trim().length < 5) {
    errors.subject = values.subject.trim()
      ? "Subject must be at least 5 characters."
      : "Subject is required.";
  }

  if (!values.category) {
    errors.category = "Please select a category.";
  }

  if (values.message.trim().length < 20) {
    errors.message = values.message.trim()
      ? "Message must be at least 20 characters."
      : "Message is required.";
  }

  if (values.rating === 0) {
    errors.rating = "Please select a rating.";
  }

  return errors;
}

/** Controlled feedback form with client-side validation. */
function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleRatingSelect(star) {
    setFormData((prev) => ({ ...prev, rating: star }));
    if (errors.rating) {
      setErrors((prev) => ({ ...prev, rating: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    setFormData(initialForm);
  }

  function handleReset() {
    setFormData(initialForm);
    setErrors({});
  }

  if (submitted) {
    return (
      <div className="container main-discovery" style={{ paddingTop: "var(--space-2xl)" }}>
        <div className="form-success-card">
          <div style={{ fontSize: "3.5rem" }} aria-hidden="true">✅</div>
          <h2>Thank you for your feedback!</h2>
          <p style={{ color: "var(--color-text-muted)" }}>
            We have received your message and appreciate you helping us improve Flicksy.
          </p>
          <button className="btn-primary" onClick={() => setSubmitted(false)}>
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container main-discovery" style={{ paddingTop: "var(--space-2xl)" }}>
      <div className="contact-form-wrapper">
        <div>
          <h1 className="movie-section__title">📬 Contact &amp; Feedback</h1>
          <p className="contact-form-subtitle">
            Have a suggestion, bug report, or feature request? Let us know below.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                Full Name <span className="form-required">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`form-input ${errors.name ? "form-input--error" : ""}`}
                placeholder="e.g. Alex Johnson"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email Address <span className="form-required">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${errors.email ? "form-input--error" : ""}`}
                placeholder="e.g. you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="subject">
                Subject <span className="form-required">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className={`form-input ${errors.subject ? "form-input--error" : ""}`}
                placeholder="Brief summary of your message"
                value={formData.subject}
                onChange={handleChange}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category">
                Category <span className="form-required">*</span>
              </label>
              <select
                id="category"
                name="category"
                className={`form-input ${errors.category ? "form-input--error" : ""}`}
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">-- Select a category --</option>
                <option value="bug">Bug Report</option>
                <option value="feature">Feature Request</option>
                <option value="content">Content Issue</option>
                <option value="feedback">General Feedback</option>
              </select>
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="message">
              Message <span className="form-required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              className={`form-input ${errors.message ? "form-input--error" : ""}`}
              placeholder="Write your feedback in detail (minimum 20 characters)..."
              rows={4}
              maxLength={500}
              value={formData.message}
              onChange={handleChange}
            />
            <div className="form-char-count">{formData.message.length} / 500</div>
            {errors.message && <span className="form-error">{errors.message}</span>}
          </div>

          <div className="form-group">
            <span className="form-label">
              How was your experience? <span className="form-required">*</span>
            </span>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${formData.rating >= star ? "star-btn--active" : ""}`}
                  onClick={() => handleRatingSelect(star)}
                  aria-label={`${star} star`}
                >
                  ★
                </button>
              ))}
              <span className="star-label">
                {formData.rating > 0 ? RATING_LABELS[formData.rating] : "Select a rating"}
              </span>
            </div>
            {errors.rating && <span className="form-error">{errors.rating}</span>}
          </div>

          <label className="form-checkbox-label">
            <input
              name="newsletter"
              type="checkbox"
              checked={formData.newsletter}
              onChange={handleChange}
            />
            <span>Subscribe to weekly Flicksy movie &amp; show recommendations</span>
          </label>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Submit Feedback →
            </button>
            <button type="button" className="btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
