import PageHeader from "@/components/dashboard/page-header";
import VenueTable from "@/components/venues/venue-table";
import AddVenueDialog from "@/components/venues/add-venue-dialog";

export default function VenuesPage() {
  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <PageHeader
          title="Venue Management"
          description="Manage all university venues."
        />

        <AddVenueDialog />

      </div>

      <VenueTable />

    </div>
  );
}