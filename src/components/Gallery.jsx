import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from "react-icons/fi";
import { useScrollReveal } from "../hooks/useScrollReveal";

const images = [
  {
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=82&auto=format&fit=crop",
    title: "Premium Residential Living",
    category: "Lifestyle"
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=82&auto=format&fit=crop",
    title: "Modern Architecture",
    category: "Design"
  },
  {
    url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=82&auto=format&fit=crop",
    title: "Beautiful Spaces",
    category: "Ambience"
  },
  {
    url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=82&auto=format&fit=crop",
    title: "Luxury Homes",
    category: "Residence"
  }
];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [headingRef, headingVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.08 });

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.classList.remove("modal-open");
      return;
    }

    document.body.classList.add("modal-open");

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div
          ref={headingRef}
          className={`section-heading reveal ${headingVisible ? "is-visible" : ""}`}
        >
          <span className="section-eyebrow section-eyebrow--centered">
            Project Gallery
          </span>
          <h2 className="section-title">Explore Our Property</h2>
          <p className="section-desc">
            Get a glimpse of the lifestyle and surroundings inspired by
            contemporary residential living.
          </p>
        </div>

        <div ref={gridRef} className="gallery-grid">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.title}
              className={`gallery-card gallery-card--${index} reveal ${
                gridVisible ? "is-visible" : ""
              }`}
              style={{ "--reveal-delay": `${index * 80}ms` }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View larger image: ${image.title}`}
            >
              <img src={image.url} alt={image.title} loading="lazy" />
              <div className="gallery-scrim" aria-hidden="true" />
              <span className="gallery-count-pill" aria-hidden="true">
                0{index + 1} / 0{images.length}
              </span>
              <div className="gallery-overlay">
                <div className="gallery-caption">
                  <small>{image.category}</small>
                  <span>{image.title}</span>
                </div>
                <span className="gallery-zoom-btn" aria-hidden="true">
                  <FiZoomIn />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="modal-close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image preview"
          >
            <FiX />
          </button>

          <div className="modal-frame" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.title} />
          </div>

          <div className="modal-bar" onClick={(e) => e.stopPropagation()}>
            <div className="modal-caption">
              <span>
                {selectedImage.category} — 0{selectedIndex + 1} / 0{images.length}
              </span>
              <strong>{selectedImage.title}</strong>
            </div>

            <div className="modal-nav">
              <button
                type="button"
                className="modal-nav-btn"
                onClick={showPrev}
                aria-label="Previous image"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                className="modal-nav-btn"
                onClick={showNext}
                aria-label="Next image"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
