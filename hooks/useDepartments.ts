"use client";

import { useEffect, useState } from "react";
import {
  Department,
  getDepartments,
} from "@/services/department.service";

export function useDepartments(facultyId: string) {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    async function loadDepartments() {
      const data = await getDepartments(facultyId);
      setDepartments(data);
    }

    loadDepartments();
  }, [facultyId]);

  return departments;
}