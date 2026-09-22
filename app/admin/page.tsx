"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Stats {
  donations: { total: number; amount: number; pending: number };
  testimonials: { total: number; approved: number };
  contacts: { total: number; new: number };
}

export default function AdminPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 401) {
          localStorage.removeItem("admin_token");
          router.replace("/admin/login");
          return;
        }
        if (!res.ok) throw new Error("Failed to load stats");
        return res.json();
      })
      .then((data) => data && setStats(data))
      .catch((err) => setError(err.message));
  }, [router]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!stats) return <p className="text-gray-500">Loading dashboard...</p>;

  const cards = [
    {
      label: "Total Donations",
      value: stats.donations.total,
      sub: `₹${Number(stats.donations.amount).toLocaleString("en-IN")}`,
      color: "bg-blue-600",
      href: "/admin/donations",
    },
    {
      label: "Pending Donations",
      value: stats.donations.pending,
      sub: "Need review",
      color: "bg-yellow-500",
      href: "/admin/donations",
    },
    {
      label: "Testimonials",
      value: stats.testimonials.total,
      sub: `${stats.testimonials.approved} approved`,
      color: "bg-green-600",
      href: "/admin/testimonials",
    },
    {
      label: "New Contacts",
      value: stats.contacts.new,
      sub: `${stats.contacts.total} total`,
      color: "bg-purple-600",
      href: "/admin/contacts",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Overview of your centre activity</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 border border-gray-100"
          >
            <div className={`w-10 h-10 ${c.color} rounded-lg mb-3`} />
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">{c.value}</p>
            <p className="text-xs text-gray-400 mt-1">{c.sub}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}