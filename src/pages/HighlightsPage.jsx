import PageHeader from "../components/PageHeader";
import Highlights from "../components/Highlights";
import EnquiryForm from "../components/EnquiryForm";

function HighlightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project Highlights"
        breadcrumb="Highlights"
        title="Designed for Modern Living"
        subtitle="Explore the planned infrastructure, connectivity, and serene surroundings of Aliganj Greens."
      />
      <Highlights />
      <EnquiryForm />
    </>
  );
}

export default HighlightsPage;
