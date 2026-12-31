import PageHeader from "../components/PageHeader";
import EnquiryForm from "../components/EnquiryForm";

function EnquiryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Connect With Us"
        breadcrumb="Enquiry"
        title="Request a Callback"
        subtitle="Share your details with our team for updated pricing, plot availability, and site visit assistance."
      />
      <EnquiryForm />
    </>
  );
}

export default EnquiryPage;
