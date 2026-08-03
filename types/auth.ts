export interface RegisterUser {
  full_name: string;
  designation_id: string;

  faculty_id: string;
  program_id: string;

  role_id: string;

  email: string;
  phone: string;

  password: string;
  confirmPassword: string;
}