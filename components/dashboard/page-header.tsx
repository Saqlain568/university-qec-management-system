"use client";

interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({
  title,
  description,
}: PageHeaderProps) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">

      <h1 className="text-4xl font-bold text-slate-800">
        {title}
      </h1>

      <p className="mt-2 text-slate-500">
        {description}
      </p>

      <p className="mt-4 text-sm text-slate-400">
        {today}
      </p>

    </div>
  );
}