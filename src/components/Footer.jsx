import { Link } from "react-router-dom";
import {
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone
} from "react-icons/fi";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top-row">
          <Link to="/" className="footer-brand-lockup">
            <span className="logo-emblem logo-emblem--sm" aria-hidden="true">AG</span>
            <span>
              <strong>ALIGANJ GREENS</strong>
              <small>PREMIUM PLOTS</small>
            </span>
          </Link>

          <nav className="footer-nav" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/highlights">Highlights</Link>
            <Link to="/location">Location</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/enquiry">Enquiry</Link>
          </nav>

          <div className="footer-social-links">
            <a
              href="https://www.instagram.com/aristo_anurag__07/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FiInstagram />
            </a>
            <a
              href="https://www.linkedin.com/in/anurag-nishad-b77149372"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href="https://github.com/anuragnishadit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
          </div>
        </div>

        <div className="footer-contact-strip">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Aliganj+Lucknow"
            target="_blank"
            rel="noreferrer"
            className="footer-contact-pill"
          >
            <FiMapPin aria-hidden="true" />
            <span>Aliganj, Lucknow, UP</span>
          </a>

          <a href="tel:+917459840858" className="footer-contact-pill">
            <FiPhone aria-hidden="true" />
            <span>+91 74598 40858</span>
          </a>

          <a
            href="mailto:anuragnishad102@gmail.com"
            className="footer-contact-pill"
          >
            <FiMail aria-hidden="true" />
            <span>anuragnishad102@gmail.com</span>
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {CURRENT_YEAR} Aliganj Greens. All Rights Reserved.</p>
          <p>Project details and images are placeholders for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
