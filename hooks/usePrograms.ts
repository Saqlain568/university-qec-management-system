"use client";

import { useEffect, useState } from "react";
import { getProgramsByFaculty } from "@/services/program.service";

interface Program {
  id: string;
  program_name: string;
}

export function usePrograms(facultyId: string) {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    async function loadPrograms() {
      if (!facultyId) {
        setPrograms([]);
        return;
      }

      const data = await getProgramsByFaculty(facultyId);
      setPrograms(data);
    }

    loadPrograms();
  }, [facultyId]);

  return programs;
}