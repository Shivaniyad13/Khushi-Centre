"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Donation, DonationStats } from "@/types/donation";

export default function AdminDonationPage() {
  const router = useRouter();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [stats, setStats] = useState<DonationStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "success" | "failed">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const getApiUrl = (): string => process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const getAuthToken = (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("admin_token");
  };

  const loadData = async (): Promise<void> => {
    const token = getAuthToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const baseUrl = getApiUrl();

      // Fetch list and stats in parallel
      const [listRes, statsRes] = await Promise.all([
        fetch(`${baseUrl}/api/donation`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        }),
        fetch(`${baseUrl}/api/donation/stats`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        }),
      ]);

      if (listRes.status === 401 || statsRes.status === 401) {
        localStorage.removeItem("admin_token");
        router.replace("/admin/login");
        return;
      }

      if (!listRes.ok) throw new Error("Failed to load donations list");

      const listData: Donation[] = await listRes.json();
      setDonations(listData);

      if (statsRes.ok) {
        const statsData: DonationStats = await statsRes.json();
        setStats(statsData);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load donation data";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, [router]);

  const updateStatus = async (
    id: string,
    newStatus: "pending" | "success" | "failed"
  ): Promise<void> => {
    const token = getAuthToken();
    if (!token) return;

    try {
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/donation/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setDonations((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
      );
      // reload stats
      void loadData();
    } catch (err) {
      alert("Failed to update donation status.");
    }
  };

  const deleteDonation = async (id: string): Promise<void> => {
    if (!confirm("Are you sure you want to delete this donation record?")) return;

    const token = getAuthToken();
    if (!token) return;

    try {
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/donation/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to delete record");

      setDonations((prev) => prev.filter((d) => d.id !== id));
      void loadData();
    } catch (err) {
      alert("Error deleting donation record.");
    }
  };

  // Filter & Search logic
  const filteredDonations = donations.filter((d) => {
    const matchesStatus = filterStatus === "all" || d.status === filterStatus;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      d.donorName.toLowerCase().includes(query) ||
      d.email.toLowerCase().includes(query) ||
      (d.purpose && d.purpose.toLowerCase().includes(query));

    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: "pending" | "success" | "failed") => {
    switch (status) {
      case "success":
        return (
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
            Success
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            Pending
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
            Failed
          </span>
        );
    }
  };

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Donation Dashboard</h1>
        <p className="text-sm text-gray-500">Track and manage financial contributions & support.</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* TOP STATS CARDS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500">Total Collected</p>
          <h3 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            ₹{stats ? stats.totalAmount.toLocaleString("en-IN") : 0}
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            From {stats ? stats.totalCount : 0} total donations
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500">This Month</p>
          <h3 className="mt-1 text-2xl font-extrabold text-emerald-600 sm:text-3xl">
            ₹{stats ? stats.thisMonthAmount.toLocaleString("en-IN") : 0}
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            {stats ? stats.thisMonthCount : 0} donations received this month
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
            Pending Verifications
          </p>
          <h3 className="mt-1 text-2xl font-extrabold text-amber-600 sm:text-3xl">
            {stats ? stats.statusBreakdown.pending : 0}
          </h3>
          <p className="mt-1 text-xs text-gray-400">Requires review or confirmation</p>
        </div>
      </div>

      {/* CONTROLS: SEARCH & FILTER */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by donor name or email..."
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 pl-10 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
          <svg
            className="absolute left-3 top-3 h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["all", "success", "pending", "failed"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                filterStatus === status
                  ? "bg-slate-900 text-white shadow-sm"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* DONATIONS LIST / TABLE */}
      {loading ? (
        <div className="py-12 text-center text-gray-500">Loading donations...</div>
      ) : filteredDonations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
          No donations found matching your criteria.
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE VIEW */}
          <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Donor Details</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredDonations.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-slate-900">{d.donorName}</div>
                      <div className="text-xs text-gray-500">{d.email}</div>
                      {d.phone && <div className="text-xs text-gray-400">{d.phone}</div>}
                    </td>

                    <td className="px-4 py-3.5 font-bold text-slate-900">
                      ₹{d.amount.toLocaleString("en-IN")}{" "}
                      <span className="text-[10px] text-gray-400 font-normal">{d.currency}</span>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-gray-700">
                      {d.purpose || <span className="italic text-gray-400">General Fund</span>}
                      {d.paymentId && (
                        <div className="text-[10px] text-gray-400">Ref: {d.paymentId}</div>
                      )}
                      {d.screenshotUrl && (
                        <a
                          href={d.screenshotUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 block text-xs font-medium text-brand underline"
                        >
                          View payment screenshot
                        </a>
                      )}
                    </td>

                    <td className="px-4 py-3.5">
                      <select
                        value={d.status}
                        onChange={(e) =>
                          updateStatus(d.id, e.target.value as "pending" | "success" | "failed")
                        }
                        className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-slate-900"
                      >
                        <option value="pending">Pending</option>
                        <option value="success">Success</option>
                        <option value="failed">Failed</option>
                      </select>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-gray-500 whitespace-nowrap">
                      {new Date(d.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => deleteDonation(d.id)}
                        className="rounded bg-red-50 border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-100 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS VIEW */}
          <div className="space-y-4 md:hidden">
            {filteredDonations.map((d) => (
              <div
                key={d.id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">{d.donorName}</h3>
                    <p className="text-xs text-gray-500">{d.email}</p>
                    {d.phone && <p className="text-xs text-gray-400">{d.phone}</p>}
                  </div>
                  {getStatusBadge(d.status)}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                  <div>
                    <span className="text-xs text-gray-400">Amount</span>
                    <p className="text-lg font-extrabold text-slate-900">
                      ₹{d.amount.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400">Purpose</span>
                    <p className="text-xs font-medium text-gray-700">
                      {d.purpose || "General Fund"}
                    </p>
                  </div>
                </div>
                {d.screenshotUrl && (
                  <a
                    href={d.screenshotUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-medium text-brand underline"
                  >
                    View payment screenshot
                  </a>
                )}

                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
                  <select
                    value={d.status}
                    onChange={(e) =>
                      updateStatus(d.id, e.target.value as "pending" | "success" | "failed")
                    }
                    className="rounded border border-gray-300 bg-white px-2 py-1 text-xs font-medium"
                  >
                    <option value="pending">Pending</option>
                    <option value="success">Success</option>
                    <option value="failed">Failed</option>
                  </select>

                  <button
                    onClick={() => deleteDonation(d.id)}
                    className="rounded bg-red-50 px-2.5 py-1 text-xs text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
