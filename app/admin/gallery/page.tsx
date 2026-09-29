"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { GalleryImage } from "@/types/gallery";

export default function AdminGalleryPage() {
  const router = useRouter();
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const getApiUrl = (): string => process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const getAuthToken = (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("admin_token");
  };

  const loadImages = async (): Promise<void> => {
    try {
      setError("");
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/gallery`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load gallery images");
      const data: { images: GalleryImage[] } = await res.json();
      setImages(data.images ?? []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load images";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }
    void loadImages();
  }, [router]);

  const onUpload = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const token = getAuthToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("file") as File | null;

    if (!file || file.size === 0) {
      setError("Please select an image file to upload.");
      return;
    }

    setUploading(true);

    try {
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/gallery/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to upload image");
      }

      setSuccess("Image uploaded successfully!");
      form.reset();
      await loadImages();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload error";
      setError(msg);
    } finally {
      setUploading(false);
    }
  };

  const onDelete = async (id: string): Promise<void> => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    setError("");
    setSuccess("");
    const token = getAuthToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    try {
      const baseUrl = getApiUrl();
      const res = await fetch(`${baseUrl}/api/gallery/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete image");
      }

      setSuccess("Image deleted successfully.");
      await loadImages();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Delete failed";
      setError(msg);
    }
  };

  const resolveImageUrl = (rawUrl: string): string => {
    if (!rawUrl) return "";
    if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
      return rawUrl;
    }
    const baseUrl = getApiUrl();
    return `${baseUrl}${rawUrl.startsWith("/") ? "" : "/"}${rawUrl}`;
  };

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Gallery Admin — 2026</h1>
          <p className="text-sm text-gray-500">
            Upload new photos or manage existing home page slider images.
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {success}
        </div>
      )}

      {/* Upload Box */}
      <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Upload New Photo</h2>
        <form onSubmit={onUpload} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Select Image (PNG, JPG, WEBP)
            </label>
            <input
              type="file"
              name="file"
              accept="image/*"
              required
              className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 text-sm text-gray-900 file:mr-4 file:border-0 file:bg-slate-900 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white hover:file:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Caption (Optional)
            </label>
            <input
              type="text"
              name="caption"
              placeholder="e.g. Healthcare Drive in Rural Delhi 2026"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white shadow transition hover:bg-slate-800 disabled:opacity-50"
          >
            {uploading ? (
              <>
                <svg
                  className="-ml-1 mr-2 h-4 w-4 animate-spin text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Uploading...
              </>
            ) : (
              "Upload Photo"
            )}
          </button>
        </form>
      </div>

      {/* Image Grid */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Uploaded Photos ({images.length})
          </h2>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading gallery images...</div>
        ) : images.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
            No gallery images found. Use the form above to upload images.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full bg-gray-100">
                  <Image
                    src={resolveImageUrl(img.url)}
                    alt={img.caption || "Gallery item"}
                    fill
                    unoptimized
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 text-xs text-gray-700" title={img.caption || ""}>
                    {img.caption || <span className="italic text-gray-400">No caption</span>}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
                    <span className="text-[10px] text-gray-400">ID: {img.id.slice(0, 8)}</span>
                    <button
                      onClick={() => onDelete(img.id)}
                      className="rounded bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-100 hover:text-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}