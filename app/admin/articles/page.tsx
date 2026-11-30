"use client";

import { useCallback, useEffect, useState } from "react";
import { apiUrl } from "@/lib/api";

type Article = {
  id: string;
  title: string;
  authorName: string;
  authorEmail: string;
  phone: string | null;
  category: string;
  excerpt: string;
  content: string;
  imageUrl: string | null;
  documentUrl: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filter, setFilter] = useState<"pending" | "approved" | "rejected" | "all">("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch(apiUrl(`/api/articles/admin?status=${filter}`), {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : null;
      if (!res.ok) {
        throw new Error(
          data && typeof data.error === "string"
            ? data.error
            : `Failed to load articles (HTTP ${res.status})`
        );
      }
      if (!Array.isArray(data)) {
        throw new Error("The article service returned an invalid response.");
      }
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load articles");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const updateStatus = async (id: string, status: Article["status"]) => {
    const token = localStorage.getItem("admin_token");
    const res = await fetch(apiUrl(`/api/articles/admin/${id}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      alert("Failed to update article status");
      return;
    }
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this article?")) return;
    const token = localStorage.getItem("admin_token");
    const res = await fetch(apiUrl(`/api/articles/admin/${id}`), {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      alert("Failed to delete article");
      return;
    }
    await load();
  };

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Articles</h1>
          <p className="text-sm text-gray-500">Review submissions and publish approved articles.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["pending", "approved", "rejected", "all"] as const).map((item) => (
            <button
              key={item}
              onClick={() => {
                if (filter === item) return;
                setLoading(true);
                setError("");
                setFilter(item);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize ${
                filter === item ? "bg-emerald-600 text-white" : "border border-gray-200 bg-white text-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="py-10 text-center text-gray-500">Loading articles...</p>}
      {error && <div className="rounded-lg border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800">{error}</div>}
      {!loading && !error && articles.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
          No {filter} articles.
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {articles.map((article) => (
          <article key={article.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            {article.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={apiUrl(article.imageUrl)}
                alt={article.title}
                className="mb-4 h-44 w-full rounded-lg object-cover"
              />
            )}
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">{article.category}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                article.status === "approved" ? "bg-emerald-100 text-emerald-700"
                  : article.status === "rejected" ? "bg-rose-100 text-rose-700"
                  : "bg-amber-100 text-amber-700"
              }`}>
                {article.status}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{article.title}</h2>
            <p className="mt-2 text-sm font-medium text-gray-600">{article.authorName} · {article.authorEmail}</p>
            {article.phone && <p className="text-xs text-gray-500">{article.phone}</p>}
            <p className="mt-3 text-sm text-gray-700">{article.excerpt}</p>
            <details className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
              <summary className="cursor-pointer text-sm font-semibold text-gray-800">View full article</summary>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-gray-700">{article.content}</p>
            </details>
            {article.documentUrl && (
              <a
                href={apiUrl(article.documentUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
              >
                Open submitted PDF / image
              </a>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {article.status !== "approved" && (
                <button onClick={() => updateStatus(article.id, "approved")} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
                  Approve & Publish
                </button>
              )}
              {article.status !== "rejected" && (
                <button onClick={() => updateStatus(article.id, "rejected")} className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">
                  Reject
                </button>
              )}
              <button onClick={() => remove(article.id)} className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
