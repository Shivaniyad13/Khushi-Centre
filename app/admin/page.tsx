"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { GalleryImage } from "@/types/gallery";
import type { ContactMessage } from "@/types/contact";
import type { Donation, DonationStats } from "@/types/donation";

export default function AdminDashboardHome() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [galleryCount, setGalleryCount] = useState<number>(0);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [donationStats, setDonationStats] = useState<DonationStats | null>(null);

  const getApiUrl = (): string => process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const getAuthToken = (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("admin_token");
  };

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError("");
        const baseUrl = getApiUrl();
        const headers = { Authorization: `Bearer ${token}` };

        const [galleryRes, contactRes, donationRes, statsRes] = await Promise.all([
          fetch(`${baseUrl}/api/gallery`, { cache: "no-store" }),
          fetch(`${baseUrl}/api/contact`, { headers, cache: "no-store" }),
          fetch(`${baseUrl}/api/donation`, { headers, cache: "no-store" }),
          fetch(`${baseUrl}/api/donation/stats`, { headers, cache: "no-store" }),
        ]);

        if (contactRes.status === 401 || donationRes.status === 401) {
          localStorage.removeItem("admin_token");
          router.replace("/admin/login");
          return;
        }

        if (galleryRes.ok) {
          const gData: { images: GalleryImage[] } = await galleryRes.json();
          setGalleryCount(gData.images?.length || 0);
        }

        if (contactRes.ok) {
          const cData: ContactMessage[] = await contactRes.json();
          setContacts(cData || []);
        }

        if (donationRes.ok) {
          const dData: Donation[] = await donationRes.json();
          setDonations(dData || []);
        }

        if (statsRes.ok) {
          const sData: DonationStats = await statsRes.json();
          setDonationStats(sData);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to load dashboard statistics";
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    void loadDashboardData();
  }, [router]);

  const unreadContacts = contacts.filter((c) => !c.read).length;
  const recentContacts = contacts.slice(0, 5);
  const recentDonations = donations.slice(0, 5);

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Dashboard Overview</h1>
        <p className="text-sm text-gray-500">Welcome to Khushi Centre Admin Control Panel.</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-gray-500">Loading dashboard statistics...</div>
      ) : (
        <>
          {/* STATS CARDS */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Link
              href="/admin/gallery"
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Gallery Images
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition">
                {galleryCount}
              </h3>
              <p className="mt-1 text-[11px] text-emerald-600 font-medium">Manage photos →</p>
            </Link>

            <Link
              href="/admin/contact"
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Total Contacts
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition">
                {contacts.length}
              </h3>
              <p className="mt-1 text-[11px] text-blue-600 font-medium">View all messages →</p>
            </Link>

            <Link
              href="/admin/contact"
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Unread Contacts
              </p>
              <h3 className="mt-1 text-2xl font-bold text-amber-600">{unreadContacts}</h3>
              <p className="mt-1 text-[11px] text-amber-600 font-medium">Action required →</p>
            </Link>

            <Link
              href="/admin/donation"
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Total Donations
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition">
                {donations.length}
              </h3>
              <p className="mt-1 text-[11px] text-emerald-600 font-medium">View donations →</p>
            </Link>

            <Link
              href="/admin/donation"
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Total Amount
              </p>
              <h3 className="mt-1 text-2xl font-bold text-emerald-600">
                ₹{donationStats ? donationStats.totalAmount.toLocaleString("en-IN") : 0}
              </h3>
              <p className="mt-1 text-[11px] text-emerald-600 font-medium">Financial summary →</p>
            </Link>
          </div>

          {/* QUICK LINKS BANNER */}
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Link
              href="/admin/gallery"
              className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50/50 p-4 transition hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Gallery Admin</h4>
                <p className="text-xs text-gray-500">Upload live photos for home slider</p>
              </div>
            </Link>

            <Link
              href="/admin/contact"
              className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50/50 p-4 transition hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Contact Admin</h4>
                <p className="text-xs text-gray-500">Read & reply to website messages</p>
              </div>
            </Link>

            <Link
              href="/admin/donation"
              className="flex items-center gap-4 rounded-2xl border border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50/50 p-4 transition hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white shadow-sm">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Donation Admin</h4>
                <p className="text-xs text-gray-500">Track donor records & monthly stats</p>
              </div>
            </Link>
          </div>

          {/* RECENT ACTIVITY SECTION */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* RECENT CONTACTS */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Recent Messages</h3>
                <Link
                  href="/admin/contact"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  View all →
                </Link>
              </div>

              {recentContacts.length === 0 ? (
                <p className="py-6 text-center text-xs text-gray-400">No contact messages yet.</p>
              ) : (
                <div className="divide-y divide-gray-100">
                  {recentContacts.map((c) => (
                    <div key={c.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-slate-900">{c.name}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            c.read ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {c.read ? "Read" : "Unread"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-1 mt-0.5">
                        {c.subject ? `${c.subject}: ` : ""}
                        {c.message}
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        {new Date(c.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RECENT DONATIONS */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Recent Donations</h3>
                <Link
                  href="/admin/donation"
                  className="text-xs font-semibold text-emerald-600 hover:underline"
                >
                  View all →
                </Link>
              </div>

              {recentDonations.length === 0 ? (
                <p className="py-6 text-center text-xs text-gray-400">No donation records yet.</p>
              ) : (
                <div className="divide-y divide-gray-100">
                  {recentDonations.map((d) => (
                    <div key={d.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-semibold text-sm text-slate-900">
                            {d.donorName}
                          </span>
                          <p className="text-xs text-gray-500">{d.email}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-sm text-slate-900">
                            ₹{d.amount.toLocaleString("en-IN")}
                          </span>
                          <span
                            className={`block text-[10px] font-semibold capitalize ${
                              d.status === "success"
                                ? "text-emerald-600"
                                : d.status === "pending"
                                ? "text-amber-600"
                                : "text-rose-600"
                            }`}
                          >
                            {d.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}