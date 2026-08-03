import { supabase } from "@/lib/supabase/client";

export interface Faculty {
  id: string;
  faculty_name: string;
}

export async function getFaculties(): Promise<Faculty[]> {
  const { data, error } = await supabase
    .from("faculties")
    .select("id, faculty_name")
    .eq("status", true)
    .order("faculty_name", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}