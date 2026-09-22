"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

const STATUSES = ["new", "read", "replied"];

export default function ContactsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Contact[]>([]);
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
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/contacts`, {
        headers,
      });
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

  async function updateStatus(id: number, status: string) {
    const headers = authHeader();
    if (!headers) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this message?")) return;
    const headers = authHeader();
    if (!headers) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/contacts/${id}`, {
      method: "DELETE",
      headers,
    });
    load();
  }

  function badge(status: string) {
    const map: Record<string, string> = {
      new: "bg-blue-100 text-blue-700",
      read: "bg-yellow-100 text-yellow-700",
      replied: "bg-green-100 text-green-700",
    };
    return map[status] || "bg-gray-100 text-gray-700";
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Contact Messages</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left p-3">From</th>
              <th className="text-left p-3">Subject</th>
              <th className="text-left p-3">Message</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Date</th>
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
                  No messages yet
                </td>
              </tr>
            )}
            {items.map((c) => (
              <tr key={c.id} className="border-t hover:bg-gray-50 align-top">
                <td className="p-3">
                  <div className="font-medium text-slate-900">{c.name}</div>
                  <div className="text-gray-500 text-xs">{c.email}</div>
                  {c.phone && <div className="text-gray-500 text-xs">{c.phone}</div>}
                </td>
                <td className="p-3 text-gray-700">{c.subject || "—"}</td>
                <td className="p-3 text-gray-700 max-w-xs">
                  <p className="line-clamp-3">{c.message}</p>
                </td>
                <td className="p-3">
                  <select
                    value={c.status}
                    onChange={(e) => updateStatus(c.id, e.target.value)}
                    className={`px-2 py-1 rounded text-xs font-medium capitalize border-0 ${badge(
                      c.status
                    )}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-gray-500 text-xs whitespace-nowrap">
                  {new Date(c.created_at).toLocaleDateString("en-IN")}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => remove(c.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}