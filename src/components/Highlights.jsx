import {
  FiHome,
  FiMap,
  FiNavigation,
  FiShield,
  FiSun,
  FiZap
} from "react-icons/fi";
import { useScrollReveal } from "../hooks/useScrollReveal";

const highlights = [
  {
    icon: <FiMap />,
    title: "Prime Location",
    description: "Well-connected residential location in Aliganj, Lucknow."
  },
  {
    icon: <FiShield />,
    title: "Secure Community",
    description: "Planned security facilities for comfortable living."
  },
  {
    icon: <FiZap />,
    title: "Modern Infrastructure",
    description: "Proposed electricity and essential infrastructure."
  },
  {
    icon: <FiSun />,
    title: "Green Spaces",
    description: "Planned green surroundings and open spaces."
  },
  {
    icon: <FiNavigation />,
    title: "Easy Connectivity",
    description: "Convenient access to nearby roads and facilities."
  },
  {
    icon: <FiHome />,
    title: "Flexible Plots",
    description: "Plot options designed for your dream home."
  }
];

function Highlights() {
  const [headingRef, headingVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.08 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section highlights-section" id="highlights">
      <div className="container">
        <div
          ref={headingRef}
          className={`section-heading section-heading--split reveal ${
            headingVisible ? "is-visible" : ""
          }`}
        >
          <div>
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 className="section-title">Experience Better Living</h2>
          </div>

          <p className="section-desc">
            Everything you need to build a comfortable and beautiful lifestyle
            in a serene residential setting.
          </p>
        </div>

        <div ref={gridRef} className="highlights-grid">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className={`highlight-card reveal ${gridVisible ? "is-visible" : ""}`}
              style={{ "--reveal-delay": `${index * 75}ms` }}
              onMouseMove={handleMouseMove}
            >
              <div className="highlight-card-top">
                <div className="highlight-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <span className="highlight-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;
