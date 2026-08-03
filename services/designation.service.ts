import { supabase } from "@/lib/supabase/client";

export interface Designation {
  id: string;
  designation_name: string;
}

export async function getDesignations(): Promise<Designation[]> {
  const { data, error } = await supabase
    .from("designations")
    .select("id, designation_name")
    .eq("status", true)
    .order("designation_name", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}