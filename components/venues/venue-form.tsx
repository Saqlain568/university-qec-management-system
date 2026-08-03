"use client";

import { useState } from "react";

import { createVenue } from "@/services/venue.service";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function VenueForm() {
  const [form, setForm] = useState({
    venue_name: "",
    venue_type: "",
    capacity: "",
    location: "",
    status: true,
  });

  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (
      !form.venue_name ||
      !form.venue_type ||
      !form.capacity ||
      !form.location
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await createVenue({
        venue_name: form.venue_name,
        venue_type: form.venue_type,
        capacity: Number(form.capacity),
        location: form.location,
        status: form.status,
      });

      alert("Venue added successfully!");

      setForm({
        venue_name: "",
        venue_type: "",
        capacity: "",
        location: "",
        status: true,
      });
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to save venue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Venue Name */}
      <div>
        <Label>Venue Name</Label>

        <Input
          name="venue_name"
          value={form.venue_name}
          onChange={handleChange}
          placeholder="Main Auditorium"
        />
      </div>

      {/* Venue Type */}
      <div>
        <Label>Venue Type</Label>

        <select
          name="venue_type"
          value={form.venue_type}
          onChange={handleChange}
          className="w-full rounded-md border border-input bg-background px-3 py-2"
        >
          <option value="">Select Venue Type</option>

          <option value="Auditorium">Auditorium</option>
          <option value="Seminar Hall">Seminar Hall</option>
          <option value="Conference Room">Conference Room</option>
          <option value="Board Room">Board Room</option>
          <option value="Computer Lab">Computer Lab</option>
          <option value="AHS Laboratory">AHS Laboratory</option>
          <option value="Medical Laboratory">Medical Laboratory</option>
          <option value="Classroom">Classroom</option>
          <option value="Outdoor Area">Outdoor Area</option>
        </select>
      </div>

      {/* Capacity */}
      <div>
        <Label>Capacity</Label>

        <Input
          type="number"
          name="capacity"
          value={form.capacity}
          onChange={handleChange}
          placeholder="100"
        />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>

        <Input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Block A"
        />
      </div>

      {/* Status */}
      <div>
        <Label>Status</Label>

        <select
          name="status"
          value={form.status ? "true" : "false"}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              status: e.target.value === "true",
            }))
          }
          className="w-full rounded-md border border-input bg-background px-3 py-2"
        >
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
      </div>

      <Button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save Venue"}
      </Button>

    </form>
  );
}