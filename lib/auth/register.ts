import { supabase } from "@/lib/supabase/client";
import { RegisterUser } from "@/types/auth";

export async function registerUser(user: RegisterUser) {
  // Create user in Supabase Authentication
  const { data, error } = await supabase.auth.signUp({
    email: user.email,
    password: user.password,
  });

  if (error) {
    throw error;
  }

  if (!data.user) {
    throw new Error("User registration failed.");
  }

  // Save additional information in profiles table
  const { error: profileError } = await supabase
    .from("profiles")
    .insert({
      auth_user_id: data.user.id,

      full_name: user.full_name,

      email: user.email,
      phone: user.phone,

      faculty_id: user.faculty_id,
      program_id: user.program_id,

      designation_id: user.designation_id,
      role_id: user.role_id,

      account_status: "Pending",
    });

  if (profileError) {
    throw profileError;
  }

  return data.user;
}