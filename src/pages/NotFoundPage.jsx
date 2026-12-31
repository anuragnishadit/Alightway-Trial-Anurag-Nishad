import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

function NotFoundPage() {
  return (
    <section className="not-found-section">
      <div className="page-header-glow" aria-hidden="true" />
      <div className="container not-found-inner">
        <span className="not-found-code" aria-hidden="true">404</span>
        <span className="section-eyebrow section-eyebrow--light">
          Page Not Found
        </span>
        <h1>We Could Not Find That Page</h1>
        <p>
          The page you are looking for may have moved or does not exist. Return
          to the homepage or send us an enquiry directly.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="primary-btn">
            <FiArrowLeft aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link to="/enquiry" className="ghost-btn">
            <span>Enquire Now</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
