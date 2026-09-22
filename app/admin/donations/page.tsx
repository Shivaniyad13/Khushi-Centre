"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Donation {
  id: number;
  donor_name: string;
  email: string | null;
  phone: string | null;
  campaign: string | null;
  amount: string;
  message: string | null;
  screenshot_url: string | null;
  status: string;
  created_at: string;
}

const FILTERS = ["all", "pending", "approved", "rejected"];

export default function DonationsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Donation[]>([]);
  const [filter, setFilter] = useState("all");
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

    const url =
      filter === "all"
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/admin/donations`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/admin/donations?status=${filter}`;

    try {
      const res = await fetch(url, { headers });
      if (res.status === 401) {
        localStorage.removeItem("admin_token");
        router.replace("/admin/login");
        return;
      }
      setItems(await res.json());
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [filter]);

  async function updateStatus(id: number, status: string) {
    const headers = authHeader();
    if (!headers) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/donations/${id}`, {
      method: "PATCH",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this donation?")) return;
    const headers = authHeader();
    if (!headers) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/donations/${id}`, {
      method: "DELETE",
      headers,
    });
    load();
  }

  function badge(status: string) {
    const map: Record<string, string> = {
      approved: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
      pending: "bg-yellow-100 text-yellow-700",
    };
    return map[status] || "bg-gray-100 text-gray-700";
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Donations</h1>

      <div className="flex gap-2 mb-5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${
              filter === f
                ? "bg-slate-900 text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left p-3">Donor</th>
              <th className="text-left p-3">Amount</th>
              <th className="text-left p-3">Campaign</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Screenshot</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            )}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-400">
                  No donations found
                </td>
              </tr>
            )}
            {items.map((d) => (
              <tr key={d.id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  <div className="font-medium text-slate-900">{d.donor_name}</div>
                  <div className="text-gray-500 text-xs">{d.email}</div>
                </td>
                <td className="p-3 font-semibold text-slate-900">
                  ₹{Number(d.amount).toLocaleString("en-IN")}
                </td>
                <td className="p-3 text-gray-700">{d.campaign || "—"}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium capitalize ${badge(d.status)}`}
                  >
                    {d.status}
                  </span>
                </td>
                <td className="p-3">
                  {d.screenshot_url ? (
                    <a
                      href={d.screenshot_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      View
                    </a>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => updateStatus(d.id, "approved")}
                      className="bg-green-600 hover:bg-green-700 text-white px-2.5 py-1 rounded text-xs"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateStatus(d.id, "rejected")}
                      className="bg-yellow-600 hover:bg-yellow-700 text-white px-2.5 py-1 rounded text-xs"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => remove(d.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded text-xs"
                    >
                      Del
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}