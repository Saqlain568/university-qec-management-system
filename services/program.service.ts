import { supabase } from "@/lib/supabase/client";

export async function getProgramsByFaculty(facultyId: string) {
  if (!facultyId) return [];

  const { data, error } = await supabase
    .from("programs")
    .select(`
      id,
      program_name,
      departments!inner (
        faculty_id
      )
    `)
    .eq("departments.faculty_id", facultyId)
    .order("program_name");

  if (error) {
    console.error("Programs Error:", error);
    return [];
  }

  return data ?? [];
}