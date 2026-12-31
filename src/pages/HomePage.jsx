import Hero from "../components/Hero";
import MarqueeStrip from "../components/MarqueeStrip";
import Highlights from "../components/Highlights";
import VisionSection from "../components/VisionSection";
import Location from "../components/Location";
import Gallery from "../components/Gallery";
import FAQ from "../components/FAQ";
import EnquiryForm from "../components/EnquiryForm";

function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Highlights />
      <VisionSection />
      <Location />
      <Gallery />
      <FAQ />
      <EnquiryForm />
    </>
  );
}

export default HomePage;
