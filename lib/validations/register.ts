import { z } from "zod";

export const registerSchema = z
  .object({
    full_name: z.string().min(3, "Full name is required"),

    employee_id: z.string().min(1, "Employee ID is required"),

    email: z.email("Invalid email address"),

    phone: z.string().min(11, "Phone number is required"),

    password: z.string().min(6, "Password must be at least 6 characters"),

    confirmPassword: z.string(),

    campus_id: z.string(),

    faculty_id: z.string(),

    department_id: z.string(),

    role_id: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterSchema = z.infer<typeof registerSchema>;