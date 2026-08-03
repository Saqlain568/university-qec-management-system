import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="text-center space-y-6">

        <h1 className="text-5xl font-bold text-blue-700">
          Superior University
        </h1>

        <h2 className="text-2xl font-semibold">
          Event & Quality Enhancement Management System
        </h2>

        <p className="text-gray-600">
          Version 1.0
        </p>

        <Link
          href="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Go to Login
        </Link>

      </div>
    </main>
  );
}