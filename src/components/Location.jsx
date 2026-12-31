import {
  FiBookOpen,
  FiExternalLink,
  FiHeart,
  FiMapPin,
  FiNavigation,
  FiShoppingBag,
  FiTruck
} from "react-icons/fi";
import { useScrollReveal } from "../hooks/useScrollReveal";

const places = [
  { name: "Schools & Colleges", distance: "Nearby", icon: <FiBookOpen /> },
  { name: "Hospitals", distance: "Nearby", icon: <FiHeart /> },
  { name: "Shopping Markets", distance: "Nearby", icon: <FiShoppingBag /> },
  { name: "Public Transport", distance: "Nearby", icon: <FiTruck /> }
];

function Location() {
  const [contentRef, contentVisible] = useScrollReveal();
  const [mapRef, mapVisible] = useScrollReveal({ threshold: 0.12 });

  return (
    <section className="section location-section" id="location">
      <div className="container location-grid">
        <div
          ref={contentRef}
          className={`location-content reveal ${contentVisible ? "is-visible" : ""}`}
        >
          <span className="section-eyebrow">Our Location</span>

          <h2 className="section-title">
            Connected to Everything That Matters
          </h2>

          <p className="section-desc">
            Explore a convenient residential location in Aliganj, Lucknow, with
            access to everyday essentials.
          </p>

          <div className="location-address-card">
            <div className="location-pin-badge" aria-hidden="true">
              <FiMapPin />
            </div>
            <div>
              <strong>Aliganj, Lucknow</strong>
              <span>Uttar Pradesh, India</span>
            </div>
          </div>

          <div className="nearby-list">
            {places.map((place) => (
              <div className="nearby-item" key={place.name}>
                <span className="nearby-item-left">
                  <span className="nearby-icon" aria-hidden="true">
                    {place.icon}
                  </span>
                  {place.name}
                </span>
                <span className="nearby-badge">{place.distance}</span>
              </div>
            ))}
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Aliganj+Lucknow"
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
          >
            <span>Explore Location</span>
            <FiNavigation aria-hidden="true" />
          </a>
        </div>

        <div
          ref={mapRef}
          className={`location-map-wrap reveal ${mapVisible ? "is-visible" : ""}`}
          style={{ "--reveal-delay": "120ms" }}
        >
          <div className="location-map-accent" aria-hidden="true" />

          <div className="location-map">
            <div className="location-map-canvas">
              <iframe
                title="Aliganj Lucknow Map"
                src="https://maps.google.com/maps?q=Aliganj%20Lucknow&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="location-map-tint" aria-hidden="true" />
            </div>

            <div className="map-floating-card">
              <div>
                <strong>Aliganj Greens Site</strong>
                <span>Aliganj, Lucknow, UP</span>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Aliganj+Lucknow"
                target="_blank"
                rel="noreferrer"
                className="map-floating-link"
              >
                <span>Open Maps</span>
                <FiExternalLink aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
