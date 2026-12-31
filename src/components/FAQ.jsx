import { useState } from "react";
import { FiArrowRight, FiPlus } from "react-icons/fi";
import { useScrollReveal } from "../hooks/useScrollReveal";

const faqs = [
  {
    question: "Where is the project located?",
    answer:
      "The proposed residential plot project is located in Aliganj, Lucknow, Uttar Pradesh."
  },
  {
    question: "What is the starting price?",
    answer:
      "The indicative starting price is ₹35 Lakhs. Please contact our team for updated pricing."
  },
  {
    question: "Can I visit the project site?",
    answer:
      "Yes, you can submit the enquiry form to request a site visit."
  },
  {
    question: "What plot sizes are available?",
    answer:
      "Different plot sizes may be available. Contact the sales team for details."
  },
  {
    question: "How can I book a plot?",
    answer:
      "Submit your details through the enquiry form and our representative will contact you."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sideRef, sideVisible] = useScrollReveal();
  const [listRef, listVisible] = useScrollReveal({ threshold: 0.1 });

  const toggleFAQ = (index) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  };

  const scrollToEnquiry = (e) => {
    e.preventDefault();
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div
          ref={sideRef}
          className={`faq-sidebar reveal ${sideVisible ? "is-visible" : ""}`}
        >
          <span className="section-eyebrow">Got Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">
            Find answers to common questions about our proposed residential
            plot project.
          </p>

          <div className="faq-help-card">
            <strong>Need more details?</strong>
            <p>
              Our representative can share updated project details and assist
              with scheduling a site visit.
            </p>
            <a
              href="#enquiry"
              className="faq-help-link"
              onClick={scrollToEnquiry}
            >
              <span>Request a Callback</span>
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div ref={listRef} className="faq-container">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <div
                key={faq.question}
                className={`faq-item reveal ${isOpen ? "is-open" : ""} ${
                  listVisible ? "is-visible" : ""
                }`}
                style={{ "--reveal-delay": `${index * 60}ms` }}
              >
                <button
                  id={buttonId}
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="faq-question-left">
                    <span className="faq-num" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>

                  <span className="faq-icon-wrap" aria-hidden="true">
                    <FiPlus />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-answer-grid"
                >
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
