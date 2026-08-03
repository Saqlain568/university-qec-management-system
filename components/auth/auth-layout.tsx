"use client";

import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-6">
      <div className="grid w-full max-w-7xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

        {/* Left Branding Panel */}
        <div className="flex flex-col justify-center bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-800 p-12 text-white">

          {/* Logo Area */}
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur">
              🎓
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                University QEC
              </h1>

              <p className="text-blue-100">
                Management System
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="mt-4 text-lg leading-8 text-blue-100">
            Manage room bookings, university events, student clubs,
            surveys, quality enhancement activities and departmental
            operations through one centralized platform.
          </p>

          {/* Features */}
          <div className="mt-10 space-y-4">

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
              ✅ Secure Authentication & Authorization
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
              ✅ Academic & Administrative Management
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
              ✅ Real-Time Monitoring & Reporting
            </div>

          </div>

          {/* Footer */}
          <div className="mt-12 border-t border-white/20 pt-6 text-sm text-blue-200">
            Empowering Quality Enhancement Through Digital Transformation
          </div>

        </div>

        {/* Right Form Panel */}
        <div className="flex items-center justify-center bg-white p-8 lg:p-12">
          {children}
        </div>

      </div>
    </div>
  );
}