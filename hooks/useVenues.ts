"use client";

import { useEffect, useState } from "react";
import { getVenues, Venue } from "@/services/venue.service";

export function useVenues() {
  const [venues, setVenues] = useState<Venue[]>([]);

  useEffect(() => {
    getVenues().then(setVenues);
  }, []);

  return venues;
}