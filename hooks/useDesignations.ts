"use client";

import { useEffect, useState } from "react";
import {
  Designation,
  getDesignations,
} from "@/services/designation.service";

export function useDesignations() {
  const [designations, setDesignations] = useState<Designation[]>([]);

  useEffect(() => {
    getDesignations().then(setDesignations);
  }, []);

  return designations;
}