"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Testimonial {
  id: number;
  name: string;
  message: string;
  approved: boolean;
  created_at: string;
}

export default function TestimonialsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  function authHeader(): HeadersInit | null {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.replace("/admin/login");
      return null;
    }
    return { Authorization: `Bearer ${token}` };
  }

  async function load() {
    setLoading(true);
    const headers = authHeader();
    if (!headers) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/testimonials`,
        { headers }
      );
      if (res.status === 401) {
        localStorage.removeItem("admin_token");
        router.replace("/admin/login");
        return;
      }
      setItems(await res.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggle(id: number, approved: boolean) {
    const headers = authHeader();
    if (!headers) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/testimonials/${id}`, {
      method: "PATCH",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ approved }),
    });
    load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this testimonial?")) return;
    const headers = authHeader();
    if (!headers) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/testimonials/${id}`, {
      method: "DELETE",
      headers,
    });
    load();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Testimonials</h1>

      {loading && <p className="text-gray-500">Loading...</p>}
      {!loading && items.length === 0 && (
        <p className="text-gray-500">No testimonials yet.</p>
      )}

      <div className="grid gap-4">
        {items.map((t) => (
          <div
            key={t.id}
            className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <p className="font-semibold text-slate-900">{t.name}</p>
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium ${
                    t.approved
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {t.approved ? "Approved" : "Pending"}
                </span>
              </div>
              <p className="text-gray-700 text-sm">{t.message}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(t.created_at).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => toggle(t.id, !t.approved)}
                className={`px-4 py-1.5 rounded text-sm text-white ${
                  t.approved
                    ? "bg-yellow-600 hover:bg-yellow-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {t.approved ? "Unapprove" : "Approve"}
              </button>
              <button
                onClick={() => remove(t.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}