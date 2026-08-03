"use client";

import { useState } from "react";
import { registerUser } from "@/lib/auth/register";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { usePrograms } from "@/hooks/usePrograms";
import { useRoles } from "@/hooks/useRoles";
import { useDesignations } from "@/hooks/useDesignations";
import { useFaculties } from "@/hooks/useFaculties";

export default function RegisterForm() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    designation_id: "",
    faculty_id: "",
    program_id: "",
    role_id: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const faculties = useFaculties();
  const programs = usePrograms(form.faculty_id);
  const roles = useRoles();
  const designations = useDesignations();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await registerUser(form);

      alert("Registration Successful!");

      setForm({
        full_name: "",
        designation_id: "",
        faculty_id: "",
        program_id: "",
        role_id: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto mt-10 max-w-xl">
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          University Registration
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <Label>Full Name</Label>
            <Input
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <Label>Designation</Label>
            <select
              name="designation_id"
              value={form.designation_id}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="">Select Designation</option>

              {designations.map((designation) => (
                <option key={designation.id} value={designation.id}>
                  {designation.designation_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Faculty</Label>
            <select
              name="faculty_id"
              value={form.faculty_id}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  faculty_id: e.target.value,
                  program_id: "",
                }))
              }
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="">Select Faculty</option>

              {faculties.map((faculty) => (
                <option key={faculty.id} value={faculty.id}>
                  {faculty.faculty_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Program</Label>

            <select
              name="program_id"
              value={form.program_id}
              onChange={handleChange}
              disabled={!form.faculty_id}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="">Select Program</option>

              {programs.map((program: any) => (
                <option key={program.id} value={program.id}>
                  {program.program_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Role</Label>
            <select
              name="role_id"
              value={form.role_id}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="">Select Role</option>

              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.role_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div>
            <Label>Phone</Label>
            <Input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="03XXXXXXXXX"
            />
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label>Confirm Password</Label>
            <Input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Register"}
          </Button>

        </form>
      </CardContent>
    </Card>
  );
}