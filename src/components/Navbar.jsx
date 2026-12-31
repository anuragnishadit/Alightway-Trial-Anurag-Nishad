import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowRight, FiMenu, FiPhone, FiX } from "react-icons/fi";
import ScrollProgress from "./ScrollProgress";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/highlights", label: "Highlights" },
  { to: "/location", label: "Location" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faq", label: "FAQ" }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("drawer-open", menuOpen);

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("drawer-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <ScrollProgress />
        <div className="container nav-inner">
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <span className="logo-emblem" aria-hidden="true">AG</span>
            <span className="logo-text">
              <strong>ALIGANJ GREENS</strong>
              <small>PREMIUM PLOTS</small>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "is-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="tel:+917459840858" className="nav-phone">
              <FiPhone aria-hidden="true" />
              <span>Call Us</span>
            </a>
            <Link to="/enquiry" className="nav-enquire-btn">
              Enquire Now
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `mobile-drawer-link ${isActive ? "is-active" : ""}`
              }
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>{item.label}</span>
              <FiArrowRight aria-hidden="true" />
            </NavLink>
          ))}
        </div>

        <div className="mobile-drawer-footer">
          <a
            href="tel:+919876543210"
            className="ghost-btn"
            tabIndex={menuOpen ? 0 : -1}
          >
            <FiPhone aria-hidden="true" />
            <span>+91 98765 43210</span>
          </a>
          <Link
            to="/enquiry"
            className="primary-btn"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>Enquire Now</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
