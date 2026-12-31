import { FiArrowDown, FiArrowRight, FiMapPin, FiNavigation } from "react-icons/fi";

function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-sunbeam" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-side-rail" aria-hidden="true">
        <span className="hero-side-line" />
        <span>Lucknow · Uttar Pradesh</span>
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <FiMapPin aria-hidden="true" />
            Aliganj, Lucknow
          </span>

          <h1>
            Build Your Dream
            <br />
            Home in <span className="accent-italic">Lucknow</span>
          </h1>

          <p className="hero-lead">
            Discover premium residential plots in a peaceful location with
            modern amenities and excellent connectivity.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="primary-btn"
              onClick={() => scrollToSection("enquiry")}
            >
              <span>Enquire Now</span>
              <FiArrowRight aria-hidden="true" />
            </button>

            <button
              type="button"
              className="ghost-btn"
              onClick={() => scrollToSection("location")}
            >
              <FiNavigation aria-hidden="true" />
              <span>Explore Location</span>
            </button>
          </div>

          <p className="hero-note">
            *Price and project details are indicative placeholders.
          </p>
        </div>

        <aside className="hero-card" aria-label="Project overview">
          <span className="hero-card-corner hero-card-corner--tl" aria-hidden="true" />
          <span className="hero-card-corner hero-card-corner--br" aria-hidden="true" />
          <span className="hero-card-label">
            <span className="status-pulse" aria-hidden="true" />
            Residential Plots Starting From
          </span>
          <div className="hero-card-price">₹35 Lakhs*</div>

          <div className="hero-card-divider" />

          <div className="hero-card-meta">
            <div className="hero-card-row">
              <span>Location</span>
              <strong>Aliganj, Lucknow</strong>
            </div>
            <div className="hero-card-row">
              <span>Property Type</span>
              <strong>Residential Plots</strong>
            </div>
            <div className="hero-card-row">
              <span>Site Visits</span>
              <strong>On Request</strong>
            </div>
          </div>

          <button
            type="button"
            className="hero-card-action"
            onClick={() => scrollToSection("enquiry")}
          >
            <span>Request a Callback</span>
            <FiArrowRight aria-hidden="true" />
          </button>
        </aside>
      </div>

      <div className="hero-bottom-bar">
        <div className="container hero-bottom-inner">
          <div className="hero-pillars">
            <span className="hero-pillar">
              <span className="hero-pillar-diamond" aria-hidden="true" />
              Premium Living
            </span>
            <span className="hero-pillar">
              <span className="hero-pillar-diamond" aria-hidden="true" />
              Prime Location
            </span>
            <span className="hero-pillar">
              <span className="hero-pillar-diamond" aria-hidden="true" />
              Smart Investment
            </span>
          </div>

          <button
            type="button"
            className="hero-scroll-cue"
            style={{ background: "none", border: "none" }}
            onClick={() => scrollToSection("highlights")}
          >
            <span>Discover More</span>
            <FiArrowDown aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
