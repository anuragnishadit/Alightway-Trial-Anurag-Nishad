import PageHeader from "../components/PageHeader";
import FAQ from "../components/FAQ";
import EnquiryForm from "../components/EnquiryForm";

function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help & Details"
        breadcrumb="FAQ"
        title="Frequently Asked Questions"
        subtitle="Quick answers to the most common questions about Aliganj Greens residential plots."
      />
      <FAQ />
      <EnquiryForm />
    </>
  );
}

export default FAQPage;
