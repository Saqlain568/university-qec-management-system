"use client";

import { useEffect, useState } from "react";
import { Role, getRoles } from "@/services/role.service";

export function useRoles() {
  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {
    getRoles().then(setRoles);
  }, []);

  return roles;
}