import { logEvent } from "../utils/visitLogger";
import { useState } from "react";
import { FiAlertCircle, FiCheckCircle, FiLayers, FiLock, FiPhone, FiSend, FiUser } from "react-icons/fi";
import { useScrollReveal } from "../hooks/useScrollReveal";

function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    budget: ""
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [infoRef, infoVisible] = useScrollReveal();
  const [formRef, formVisible] = useScrollReveal({ threshold: 0.1 });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (!formData.budget) {
      newErrors.budget = "Please select your budget";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!validate()) return;

    setLoading(true);

    try {
      logEvent("form_submission", {
        name: formData.name,
        phone: formData.phone,
        budget: formData.budget
      });

      setStatus("success");

      setFormData({
        name: "",
        phone: "",
        budget: ""
      });

      setErrors({});
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };


  return (
    <section className="section enquiry-section" id="enquiry">
      <div className="container enquiry-wrapper">
        <div
          ref={infoRef}
          className={`enquiry-info reveal ${infoVisible ? "is-visible" : ""}`}
        >
          <span className="section-eyebrow section-eyebrow--light">
            Get In Touch
          </span>

          <h2 className="section-title section-title--light">
            Find Your Perfect Plot Today
          </h2>

          <p className="section-desc">
            Share your details and our property consultant will contact you
            shortly with updated details and availability.
          </p>

          <div className="enquiry-benefits">
            <div className="enquiry-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <FiCheckCircle />
              </span>
              <span>Expert property assistance</span>
            </div>

            <div className="enquiry-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <FiCheckCircle />
              </span>
              <span>Site visit assistance</span>
            </div>

            <div className="enquiry-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <FiCheckCircle />
              </span>
              <span>Complete project information</span>
            </div>
          </div>

          <a href="tel:+919876543210" className="enquiry-direct-call">
            <span className="direct-call-icon" aria-hidden="true">
              <FiPhone />
            </span>
            <span>
              <small>Speak With Us Directly</small>
              <strong>+91 74598 40858</strong>
            </span>
          </a>
        </div>

        <form
          ref={formRef}
          className={`enquiry-form reveal ${formVisible ? "is-visible" : ""}`}
          style={{ "--reveal-delay": "120ms" }}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="enquiry-form-head">
            <h3>Request a Callback</h3>
            <p>Fill in the details below and we will reach out to you.</p>
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <div className="input-wrap">
              <FiUser className="input-icon" aria-hidden="true" />
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "has-error" : ""}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
            </div>
            {errors.name && (
              <small id="name-error" className="error" role="alert">
                {errors.name}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Mobile Number *</label>
            <div className="input-wrap">
              <FiPhone className="input-icon" aria-hidden="true" />
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                inputMode="numeric"
                className={errors.phone ? "has-error" : ""}
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
            </div>
            {errors.phone && (
              <small id="phone-error" className="error" role="alert">
                {errors.phone}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="budget">Your Budget *</label>
            <div className="input-wrap">
              <FiLayers className="input-icon" aria-hidden="true" />
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className={errors.budget ? "has-error" : ""}
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? "budget-error" : undefined}
              >
                <option value="">Select your budget</option>
                <option value="Below 35 Lakhs">Below ₹35 Lakhs</option>
                <option value="35-50 Lakhs">₹35 - ₹50 Lakhs</option>
                <option value="50-75 Lakhs">₹50 - ₹75 Lakhs</option>
                <option value="75 Lakhs - 1 Crore">₹75 Lakhs - ₹1 Crore</option>
                <option value="Above 1 Crore">Above ₹1 Crore</option>
              </select>
            </div>
            {errors.budget && (
              <small id="budget-error" className="error" role="alert">
                {errors.budget}
              </small>
            )}
          </div>

          <button
            type="submit"
            className="primary-btn submit-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>Submit Enquiry</span>
                <FiSend aria-hidden="true" />
              </>
            )}
          </button>

          {status === "success" && (
            <div className="form-status form-status--success" role="status">
              <FiCheckCircle aria-hidden="true" />
              <span>Enquiry submitted successfully!</span>
            </div>
          )}

          {status === "error" && (
            <div className="form-status form-status--error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              <span>Submission failed. Please try again later.</span>
            </div>
          )}

          <small className="form-note">
            <FiLock aria-hidden="true" />
            <span>
              By submitting, you agree to be contacted regarding this project.
            </span>
          </small>
        </form>
      </div>
    </section>
  );
}

export default EnquiryForm;
