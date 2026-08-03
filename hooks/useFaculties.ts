"use client";

import { useEffect, useState } from "react";
import {
  Faculty,
  getFaculties,
} from "@/services/faculty.service";

export function useFaculties() {
  const [faculties, setFaculties] = useState<Faculty[]>([]);

  useEffect(() => {
    getFaculties().then(setFaculties);
  }, []);

  return faculties;
}