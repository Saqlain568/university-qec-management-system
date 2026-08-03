import { supabase } from "@/lib/supabase/client";

export interface Venue {
  id: string;
  venue_name: string;
  venue_type: string;
  capacity: number;
  location: string;
  status: boolean;
}

export interface CreateVenue {
  venue_name: string;
  venue_type: string;
  capacity: number;
  location: string;
  status: boolean;
}

/* ===========================
   Get All Venues
=========================== */

export async function getVenues(): Promise<Venue[]> {
  const { data, error } = await supabase
    .from("venues")
    .select("*")
    .order("venue_name", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data ?? [];
}

/* ===========================
   Create Venue
=========================== */

export async function createVenue(
  venue: CreateVenue
): Promise<void> {
  const { error } = await supabase
    .from("venues")
    .insert([venue]);

  if (error) {
    throw error;
  }
}

/* ===========================
   Update Venue
=========================== */

export async function updateVenue(
  id: string,
  venue: CreateVenue
): Promise<void> {
  const { error } = await supabase
    .from("venues")
    .update(venue)
    .eq("id", id);

  if (error) {
    throw error;
  }
}

/* ===========================
   Delete Venue
=========================== */

export async function deleteVenue(
  id: string
): Promise<void> {
  const { error } = await supabase
    .from("venues")
    .delete()
    .eq("id", id);

  if (error) {
    throw error;
  }
}