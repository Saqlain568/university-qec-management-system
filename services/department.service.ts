import { supabase } from "@/lib/supabase/client";

export interface Department {
  id: string;
  department_name: string;
}

export async function getDepartments(
  facultyId: string
): Promise<Department[]> {

  if (!facultyId) {
    return [];
  }

  const { data, error } = await supabase
    .from("departments")
    .select("id, department_name")
    .eq("faculty_id", facultyId)
    .eq("status", true)
    .order("department_name", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}