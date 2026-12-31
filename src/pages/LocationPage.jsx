import PageHeader from "../components/PageHeader";
import Location from "../components/Location";
import EnquiryForm from "../components/EnquiryForm";

function LocationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Prime Connectivity"
        breadcrumb="Location"
        title="Aliganj, Lucknow"
        subtitle="Well-connected to everyday essentials, schools, hospitals, markets, and public transport."
      />
      <Location />
      <EnquiryForm />
    </>
  );
}

export default LocationPage;
