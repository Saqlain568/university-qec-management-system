"use client";

import {
  Bell,
  Search,
  UserCircle,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">

      {/* Search */}
      <div className="hidden w-full max-w-lg lg:flex">
        <div className="relative w-full">

          <Search
            className="absolute left-3 top-3 text-slate-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search events, venues, bookings..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-4 outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white"
          />

        </div>
      </div>

      {/* Right Side */}
      <div className="ml-auto flex items-center gap-6">

        {/* Notification */}
        <button className="relative rounded-xl bg-slate-100 p-3 transition hover:bg-blue-100">
          <Bell
            className="text-slate-700"
            size={20}
          />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">

          <UserCircle
            className="text-blue-600"
            size={42}
          />

          <div>
            <h2 className="font-semibold text-slate-800">
              Saqlain
            </h2>

            <p className="text-sm text-slate-500">
              Administrator
            </p>
          </div>

        </div>

        {/* Logout */}
        <button className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-white transition hover:bg-red-600">
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </header>
  );
}