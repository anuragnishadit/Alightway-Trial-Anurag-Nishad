import { useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { logEvent } from "./utils/visitLogger";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import HighlightsPage from "./pages/HighlightsPage";
import LocationPage from "./pages/LocationPage";
import GalleryPage from "./pages/GalleryPage";
import FAQPage from "./pages/FAQPage";
import EnquiryPage from "./pages/EnquiryPage";
import NotFoundPage from "./pages/NotFoundPage";

import "./App.css";

const ROUTE_TITLES = {
  "/": "Aliganj Greens — Premium Residential Plots in Lucknow",
  "/highlights": "Highlights — Aliganj Greens",
  "/location": "Location — Aliganj Greens",
  "/gallery": "Gallery — Aliganj Greens",
  "/faq": "FAQ — Aliganj Greens",
  "/enquiry": "Enquiry — Aliganj Greens"
};

function RouteEffects() {
  const { pathname, search, hash } = useLocation();
  const lastLoggedKeyRef = useRef("");

  useEffect(() => {
    document.title =
      ROUTE_TITLES[pathname] || "Page Not Found —";

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    const visitKey = `${pathname}${search}`;
    if (lastLoggedKeyRef.current !== visitKey) {
      lastLoggedKeyRef.current = visitKey;
      logEvent("visit");
    }
  }, [pathname, search, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/highlights" element={<HighlightsPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
