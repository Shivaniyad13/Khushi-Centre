"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ContactMessage } from "@/types/contact";

export default function AdminContactPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getApiUrl = (): string => process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const getAuthToken = (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("admin_token");
  };

  const loadMessages = async (): Promise<void> => {
    const token = getAuthToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/contact`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (res.status === 401) {
        localStorage.removeItem("admin_token");
        router.replace("/admin/login");
        return;
      }

      if (!res.ok) throw new Error("Failed to load contact messages");

      const data: ContactMessage[] = await res.json();
      setMessages(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load messages";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadMessages();
  }, [router]);

  const toggleReadStatus = async (id: string, currentRead: boolean): Promise<void> => {
    const token = getAuthToken();
    if (!token) return;

    try {
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/contact/${id}/read`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ read: !currentRead }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setMessages((prev) =>
        prev.map((msg) => (msg.id === id ? { ...msg, read: !currentRead } : msg))
      );
    } catch (err) {
      alert("Error updating message status.");
    }
  };

  const deleteMessage = async (id: string): Promise<void> => {
    if (!confirm("Are you sure you want to delete this message?")) return;

    const token = getAuthToken();
    if (!token) return;

    try {
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/contact/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to delete message");

      setMessages((prev) => prev.filter((msg) => msg.id !== id));
      if (expandedId === id) setExpandedId(null);
    } catch (err) {
      alert("Error deleting message.");
    }
  };

  const toggleExpand = (id: string): void => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Contact Messages</h1>
          <p className="text-sm text-gray-500">
            View and respond to inquiries from website visitors.
          </p>
        </div>
        {unreadCount > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 self-start sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            {unreadCount} Unread Message{unreadCount > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-gray-500">Loading messages...</div>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
          No contact messages found.
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE VIEW */}
          <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Name & Contact</th>
                  <th className="px-4 py-3 font-semibold">Subject</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {messages.map((msg) => {
                  const isExpanded = expandedId === msg.id;
                  return (
                    <tr
                      key={msg.id}
                      className={`transition ${
                        !msg.read ? "bg-amber-50/50 font-semibold" : "hover:bg-gray-50"
                      }`}
                    >
                      <td colSpan={5} className="p-0">
                        <div
                          onClick={() => toggleExpand(msg.id)}
                          className="flex cursor-pointer items-center justify-between px-4 py-3.5"
                        >
                          <div className="w-1/4 pr-2">
                            <div className="flex items-center gap-2">
                              {!msg.read && (
                                <span className="h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                              )}
                              <span className="truncate text-slate-900">{msg.name}</span>
                            </div>
                            <div className="text-xs font-normal text-gray-500 truncate">{msg.email}</div>
                            {msg.phone && (
                              <div className="text-xs font-normal text-gray-400">{msg.phone}</div>
                            )}
                          </div>

                          <div className="w-1/3 pr-2">
                            <p className="truncate text-gray-800">
                              {msg.subject || <span className="italic text-gray-400">No subject</span>}
                            </p>
                            <p className="text-xs font-normal text-gray-500 truncate">
                              {msg.message}
                            </p>
                          </div>

                          <div className="w-1/6 text-xs font-normal text-gray-500">
                            {new Date(msg.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </div>

                          <div className="w-1/6">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                msg.read
                                  ? "bg-gray-100 text-gray-600"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {msg.read ? "Read" : "Unread"}
                            </span>
                          </div>

                          <div
                            className="flex items-center justify-end gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => toggleReadStatus(msg.id, msg.read)}
                              className="rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                            >
                              {msg.read ? "Mark Unread" : "Mark Read"}
                            </button>
                            <button
                              onClick={() => deleteMessage(msg.id)}
                              className="rounded bg-red-50 border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-100 transition"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        {/* Expanded Full Message Content */}
                        {isExpanded && (
                          <div className="border-t border-gray-200 bg-slate-50 p-5 text-sm font-normal text-slate-800">
                            <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
                              <span>
                                Received on: {new Date(msg.createdAt).toLocaleString("en-IN")}
                              </span>
                              <span>ID: {msg.id}</span>
                            </div>
                            <h4 className="mb-2 font-bold text-slate-900">
                              Subject: {msg.subject || "No Subject"}
                            </h4>
                            <div className="rounded-lg border border-gray-200 bg-white p-4 text-gray-800 whitespace-pre-wrap leading-relaxed shadow-inner">
                              {msg.message}
                            </div>
                            <div className="mt-3 flex items-center justify-end gap-3">
                              <a
                                href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(
                                  msg.subject || "Your Inquiry to Khushi Centre"
                                )}`}
                                className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-800 transition"
                              >
                                Reply via Email
                              </a>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS VIEW */}
          <div className="space-y-4 md:hidden">
            {messages.map((msg) => {
              const isExpanded = expandedId === msg.id;
              return (
                <div
                  key={msg.id}
                  className={`rounded-xl border p-4 shadow-sm transition ${
                    !msg.read
                      ? "border-amber-200 bg-amber-50/60 font-semibold"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        {!msg.read && <span className="h-2 w-2 rounded-full bg-blue-600" />}
                        <h3 className="font-bold text-slate-900">{msg.name}</h3>
                      </div>
                      <p className="text-xs font-normal text-gray-500">{msg.email}</p>
                      {msg.phone && (
                        <p className="text-xs font-normal text-gray-400">{msg.phone}</p>
                      )}
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        msg.read ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {msg.read ? "Read" : "Unread"}
                    </span>
                  </div>

                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-500">
                      Subject: <span className="text-slate-800">{msg.subject || "No Subject"}</span>
                    </p>
                    <p
                      onClick={() => toggleExpand(msg.id)}
                      className="mt-1 cursor-pointer text-sm font-normal text-gray-700 line-clamp-2"
                    >
                      {msg.message}
                    </p>
                  </div>

                  <p className="mt-2 text-[10px] font-normal text-gray-400">
                    {new Date(msg.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>

                  {isExpanded && (
                    <div className="mt-3 border-t border-gray-200 pt-3 text-sm font-normal text-slate-800">
                      <div className="rounded-lg border border-gray-200 bg-slate-50 p-3 text-xs leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </div>
                      <div className="mt-2">
                        <a
                          href={`mailto:${msg.email}`}
                          className="inline-block rounded bg-slate-900 px-3 py-1 text-xs text-white"
                        >
                          Reply Email
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
                    <button
                      onClick={() => toggleExpand(msg.id)}
                      className="text-xs font-medium text-slate-600 hover:underline"
                    >
                      {isExpanded ? "Collapse" : "Read Full Message"}
                    </button>

                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleReadStatus(msg.id, msg.read)}
                        className="rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-700"
                      >
                        {msg.read ? "Unread" : "Read"}
                      </button>
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="rounded bg-red-50 px-2 py-1 text-xs text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
