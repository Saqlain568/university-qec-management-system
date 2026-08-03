import PageHeader from "@/components/dashboard/page-header";
import Stats from "@/components/dashboard/widgets/stats";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <PageHeader
        title="Dashboard"
        description="Welcome to the University Event Management System."
      />

      <Stats />

    </div>
  );
}