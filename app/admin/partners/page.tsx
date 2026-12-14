"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, Trash2 } from "lucide-react";
import { apiUrl } from "@/lib/api";

type Partner = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  website: string | null;
  description: string | null;
  logoUrl: string;
  status: string;
  createdAt: string;
};

export default function AdminPartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("admin_token");
      const url = filter === "all"
        ? apiUrl("/api/admin/partners")
        : apiUrl(`/api/admin/partners?status=${filter}`);
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Backend route not found. Check backend logs.");
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      setPartners(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function updateStatus(id: string, status: string) {
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch(apiUrl(`/api/admin/partners/${id}`), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");
      load();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Error");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this partner?")) return;
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch(apiUrl(`/api/admin/partners/${id}`), {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Delete failed");
      load();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Error");
    }
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Partners</h1>
          <p className="text-sm text-gray-500">Approve or reject partnership requests</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["pending", "approved", "rejected", "all"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                filter === f
                  ? "bg-emerald-600 text-white shadow"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-3 p-8 text-gray-500">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
          Loading...
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800">
          {error}
        </div>
      )}

      {!loading && !error && partners.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
          No {filter} partners.
        </div>
      )}

      {!loading && !error && partners.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <div
              key={p.id}
              className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.logoUrl}
                alt={p.name}
                className="mb-3 h-20 w-20 rounded-lg object-contain bg-gray-50 p-1"
              />
              <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
              {p.website && (
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-600 hover:underline break-all"
                >
                  {p.website}
                </a>
              )}
              {p.email && (
                <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                  <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                  {p.email}
                </p>
              )}
              {p.phone && (
                <p className="flex items-center gap-1 text-xs text-gray-600">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                  {p.phone}
                </p>
              )}
              {p.description && (
                <p className="mt-2 text-sm text-gray-600 line-clamp-3">{p.description}</p>
              )}

              <div className="mt-3">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    p.status === "approved"
                      ? "bg-emerald-100 text-emerald-700"
                      : p.status === "rejected"
                      ? "bg-rose-100 text-rose-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {p.status}
                </span>
              </div>

              <div className="mt-auto pt-4 flex gap-2">
                {p.status !== "approved" && (
                  <button
                    onClick={() => updateStatus(p.id, "approved")}
                    className="flex-1 rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Approve
                  </button>
                )}
                {p.status !== "rejected" && (
                  <button
                    onClick={() => updateStatus(p.id, "rejected")}
                    className="flex-1 rounded-lg bg-amber-500 py-2 text-sm font-semibold text-white hover:bg-amber-600"
                  >
                    Reject
                  </button>
                )}
                <button
                  onClick={() => remove(p.id)}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-100"
                >
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}