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
    <Card className="w-full max-w-4xl border-0 bg-white/95 shadow-2xl backdrop-blur-xl">
      <CardHeader className="pb-6">
        <CardTitle className="text-center text-3xl font-bold text-blue-900">
          Create Your Account
        </CardTitle>

        <p className="text-center text-sm text-slate-500">
          University QEC Management System
        </p>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {/* Full Name */}
          <div>
            <Label className="mb-2 block">Full Name</Label>
            <Input
              className="h-11"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          {/* Designation */}
          <div>
            <Label className="mb-2 block">Designation</Label>

            <select
              name="designation_id"
              value={form.designation_id}
              onChange={handleChange}
              className="h-11 w-full rounded-md border border-slate-300 bg-white px-3"
            >
              <option value="">Select Designation</option>

              {designations.map((designation) => (
                <option
                  key={designation.id}
                  value={designation.id}
                >
                  {designation.designation_name}
                </option>
              ))}
            </select>
          </div>

          {/* Faculty */}
          <div>
            <Label className="mb-2 block">Faculty</Label>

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
              className="h-11 w-full rounded-md border border-slate-300 bg-white px-3"
            >
              <option value="">Select Faculty</option>

              {faculties.map((faculty) => (
                <option
                  key={faculty.id}
                  value={faculty.id}
                >
                  {faculty.faculty_name}
                </option>
              ))}
            </select>
          </div>

          {/* Program */}
          <div>
            <Label className="mb-2 block">Program</Label>

            <select
              name="program_id"
              value={form.program_id}
              onChange={handleChange}
              disabled={!form.faculty_id}
              className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 disabled:bg-slate-100"
            >
              <option value="">Select Program</option>

              {programs.map((program: any) => (
                <option
                  key={program.id}
                  value={program.id}
                >
                  {program.program_name}
                </option>
              ))}
            </select>
          </div>

          {/* Role */}
          <div>
            <Label className="mb-2 block">Role</Label>

            <select
              name="role_id"
              value={form.role_id}
              onChange={handleChange}
              className="h-11 w-full rounded-md border border-slate-300 bg-white px-3"
            >
              <option value="">Select Role</option>

              {roles.map((role) => (
                <option
                  key={role.id}
                  value={role.id}
                >
                  {role.role_name}
                </option>
              ))}
            </select>
          </div>

          {/* Email */}
          <div>
            <Label className="mb-2 block">Email</Label>

            <Input
              className="h-11"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div>
            <Label className="mb-2 block">Phone Number</Label>

            <Input
              className="h-11"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="03XXXXXXXXX"
            />
          </div>

          {/* Password */}
          <div>
            <Label className="mb-2 block">Password</Label>

            <Input
              className="h-11"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <Label className="mb-2 block">Confirm Password</Label>

            <Input
              className="h-11"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 pt-2">
            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white shadow-lg transition-all hover:scale-[1.01] hover:from-blue-800 hover:via-indigo-800 hover:to-purple-800"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}