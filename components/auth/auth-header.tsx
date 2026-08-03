import { GraduationCap } from "lucide-react";

export default function AuthHeader() {
  return (
    <div className="mb-8 text-center">

      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">

        <GraduationCap className="h-8 w-8 text-white" />

      </div>

      <h1 className="text-3xl font-bold text-slate-800">
        Create Account
      </h1>

      <p className="mt-2 text-slate-500">
        Register to access the University QEC Management System
      </p>

    </div>
  );
}