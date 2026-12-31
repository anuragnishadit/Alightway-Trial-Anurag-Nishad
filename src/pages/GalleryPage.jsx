import PageHeader from "../components/PageHeader";
import Gallery from "../components/Gallery";
import EnquiryForm from "../components/EnquiryForm";

function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visual Showcase"
        breadcrumb="Gallery"
        title="Project Gallery"
        subtitle="Get a closer glimpse of contemporary architectural inspiration and tranquil living."
      />
      <Gallery />
      <EnquiryForm />
    </>
  );
}

export default GalleryPage;
