const items = [
  "Residential Plots",
  "Aliganj, Lucknow",
  "Planned Green Spaces",
  "Modern Infrastructure",
  "Peaceful Living",
  "Easy Connectivity"
];

function MarqueeStrip() {
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {items.map((text, index) => (
              <span className="marquee-item" key={`${copy}-${text}`}>
                <span
                  className={
                    index % 2 === 1 ? "marquee-text marquee-text--italic" : "marquee-text"
                  }
                >
                  {text}
                </span>
                <span className="marquee-diamond" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarqueeStrip;
