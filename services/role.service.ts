import { supabase } from "@/lib/supabase/client";

export interface Role {
  id: string;
  role_name: string;
}

export async function getRoles(): Promise<Role[]> {
  const { data, error } = await supabase
    .from("roles")
    .select("id, role_name")
    .eq("status", true)
    .order("role_name", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}