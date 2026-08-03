"use client";

import {
  CalendarDays,
  Building2,
  BookOpen,
  Users,
} from "lucide-react";

import StatCard from "../stat-card";

export default function Stats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Total Events"
        value={25}
        subtitle="8 Upcoming"
        color="bg-blue-600"
        icon={<CalendarDays size={28} />}
      />

      <StatCard
        title="Venues"
        value={12}
        subtitle="10 Available"
        color="bg-emerald-600"
        icon={<Building2 size={28} />}
      />

      <StatCard
        title="Bookings"
        value={42}
        subtitle="6 Pending"
        color="bg-orange-500"
        icon={<BookOpen size={28} />}
      />

      <StatCard
        title="Users"
        value={81}
        subtitle="Active Accounts"
        color="bg-purple-600"
        icon={<Users size={28} />}
      />

    </div>
  );
}