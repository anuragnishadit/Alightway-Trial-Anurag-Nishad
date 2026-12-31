import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

function PageHeader({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="page-header">
      <div className="page-header-glow" aria-hidden="true" />
      <div className="page-header-grain" aria-hidden="true" />
      <div className="page-header-watermark" aria-hidden="true">
        {breadcrumb}
      </div>

      <div className="container page-header-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <FiChevronRight aria-hidden="true" />
          <span aria-current="page">{breadcrumb}</span>
        </nav>

        <span className="section-eyebrow section-eyebrow--light">
          {eyebrow}
        </span>
        <h1 className="page-header-title">{title}</h1>
        {subtitle && <p className="page-header-desc">{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHeader;
