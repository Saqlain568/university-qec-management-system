"use client";

import { useVenues } from "@/hooks/useVenues";

export default function VenueTable() {
  const venues = useVenues();

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md">

      <table className="min-w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-6 py-4 text-left">Venue</th>

            <th className="px-6 py-4 text-left">Type</th>

            <th className="px-6 py-4 text-left">Capacity</th>

            <th className="px-6 py-4 text-left">Location</th>

            <th className="px-6 py-4 text-left">Status</th>

          </tr>

        </thead>

        <tbody>

          {venues.map((venue) => (

            <tr
              key={venue.id}
              className="border-t hover:bg-slate-50"
            >

              <td className="px-6 py-4">
                {venue.venue_name}
              </td>

              <td className="px-6 py-4">
                {venue.venue_type}
              </td>

              <td className="px-6 py-4">
                {venue.capacity}
              </td>

              <td className="px-6 py-4">
                {venue.location}
              </td>

              <td className="px-6 py-4">
                {venue.status ? (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                    Available
                  </span>
                ) : (
                  <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                    Unavailable
                  </span>
                )}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}