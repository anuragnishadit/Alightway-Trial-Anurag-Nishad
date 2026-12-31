import { Link } from "react-router-dom";
import { FiArrowRight, FiCompass } from "react-icons/fi";
import { useScrollReveal } from "../hooks/useScrollReveal";

const pillars = [
  {
    num: "01",
    title: "Peaceful Setting",
    text: "Calm surroundings designed for comfortable everyday family living."
  },
  {
    num: "02",
    title: "Thoughtful Planning",
    text: "Open green spaces with proposed essential residential infrastructure."
  },
  {
    num: "03",
    title: "Lasting Value",
    text: "Flexible residential plot options in a well-connected Lucknow address."
  }
];

function VisionSection() {
  const [mediaRef, mediaVisible] = useScrollReveal({ threshold: 0.1 });
  const [copyRef, copyVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="section vision-section">
      <div className="container vision-grid">
        <div
          ref={mediaRef}
          className={`vision-media reveal ${mediaVisible ? "is-visible" : ""}`}
        >
          <div className="vision-frame-outline" aria-hidden="true" />

          <figure className="vision-img-main">
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=82&auto=format&fit=crop"
              alt="Serene modern home exterior surrounded by greenery"
              loading="lazy"
            />
          </figure>

          <figure className="vision-img-inset">
            <img
              src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=700&q=82&auto=format&fit=crop"
              alt="Bright contemporary living architecture"
              loading="lazy"
            />
          </figure>

          <div className="vision-floating-seal" aria-hidden="true">
            <span className="seal-icon">
              <FiCompass />
            </span>
            <div>
              <small>Location</small>
              <strong>Aliganj, Lucknow</strong>
            </div>
          </div>
        </div>

        <div
          ref={copyRef}
          className={`vision-copy reveal ${copyVisible ? "is-visible" : ""}`}
          style={{ "--reveal-delay": "120ms" }}
        >
          <span className="section-eyebrow">The Vision</span>
          <h2 className="section-title">
            A Calm Sanctuary in <span className="editorial-italic">Aliganj</span>
          </h2>
          <p className="section-desc">
            Aliganj Greens brings together the freedom of building your own home
            with the comfort of a planned, well-connected residential community
            in Lucknow.
          </p>

          <div className="vision-pillars">
            {pillars.map((pillar) => (
              <div className="vision-pillar" key={pillar.num}>
                <span className="vision-pillar-num">{pillar.num}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="vision-actions">
            <Link to="/gallery" className="primary-btn">
              <span>Explore Gallery</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/enquiry" className="text-arrow-link">
              <span>Book a Site Visit</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisionSection;
