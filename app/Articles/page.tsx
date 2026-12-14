"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Heart, MessageCircle, X } from "lucide-react";
import SectionTitle from "@/components/sections/SectionTitle";
import { apiUrl } from "@/lib/api";

/* ============================================================
   TYPES
============================================================ */

type Comment = {
  id: string;
  name: string;
  text: string;
  date: string;
};

type Article = {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  category: string;
  image: string;
  documentUrl?: string;
  likes: number;
  comments: Comment[];
};

const FALLBACK_INTERACTIONS_KEY = "article_fallback_interactions";

type FallbackInteraction = {
  liked: boolean;
  comments: Comment[];
};

function readFallbackInteractions(): Record<string, FallbackInteraction> {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(FALLBACK_INTERACTIONS_KEY) || "{}"
    );
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) return {};

    return Object.fromEntries(
      Object.entries(stored).map(([id, value]) => {
        if (!value || typeof value !== "object" || Array.isArray(value)) {
          return [id, { liked: false, comments: [] }];
        }
        const interaction = value as { liked?: unknown; comments?: unknown };
        return [
          id,
          {
            liked: interaction.liked === true,
            comments: Array.isArray(interaction.comments)
              ? interaction.comments.filter(
                  (comment): comment is Comment =>
                    !!comment &&
                    typeof comment === "object" &&
                    "id" in comment &&
                    "name" in comment &&
                    "text" in comment &&
                    "date" in comment &&
                    typeof comment.id === "string" &&
                    typeof comment.name === "string" &&
                    typeof comment.text === "string" &&
                    typeof comment.date === "string"
                )
              : [],
          },
        ];
      })
    );
  } catch {
    return {};
  }
}

/* ============================================================
   ARTICLES DATA
============================================================ */

const initialArticles: Article[] = [
  {
    id: "green-ribbon-campaign",
    title:
      "Green Ribbon Campaign (For Mental Health Awareness and Orientation)",
    excerpt:
      "For mental health awareness and orientation across communities.",
    content: [
      "The Green Ribbon Campaign is a flagship initiative of Khushi Centre for Rehabilitation & Research dedicated to raising awareness about mental health and breaking the stigma surrounding it. Through community outreach, school programs, and public events, we encourage open conversations about mental well-being.",

      "Our campaign focuses on orientation sessions, counselling support, and creating safe spaces where individuals can seek help without fear or judgment. We believe that mental health is as important as physical health and must be treated with the same urgency and compassion.",
    ],
    date: "October 25, 2025",
    category: "Health",
    image: "/images/campaigns/campaign-green-ribbon.avif",
    likes: 0,
    comments: [],
  },

  {
    id: "swasth-bachpan-swasth-bhavishya",
    title:
      "Building Healthier Futures – Swasth Bachpan Swasth Bhavishya Abhiyan",
    excerpt:
      "A nationwide campaign dedicated to ensuring that every child enjoys a healthy childhood and a brighter future.",
    content: [
      "At Khushi Centre for Rehabilitation & Research, we believe that a nation's true progress begins with the well-being of its children. Every child deserves a healthy start, proper nutrition, and the opportunity to grow in a safe, supportive environment.",

      "With this vision, we launched our flagship initiative — Swasth Bachpan Swasth Bhavishya Abhiyan, a nationwide campaign dedicated to ensuring that every child enjoys a healthy childhood and a brighter future.",

      "This initiative focuses on four key pillars — preventive healthcare, nutrition awareness, hygiene education, and community participation. We conduct regular health camps, school visits, and community workshops to raise awareness about essential health practices, balanced diets, and early disease prevention.",

      "Our team of experts, volunteers, and healthcare professionals works tirelessly to reach children in both urban and rural communities, providing vital guidance and health check-ups.",

      "We understand that child health is not just about physical well-being — it's also about emotional and mental wellness. Therefore, the campaign includes sessions that help parents and educators understand the importance of emotional support, stress-free learning, and a nurturing environment for children's growth.",

      "Over the years, the Swasth Bachpan Swasth Bhavishya Abhiyan has touched thousands of lives by spreading awareness, improving hygiene habits, and reducing preventable diseases. Our collaborative approach, involving schools, families, and community leaders, ensures that the message of good health reaches every home.",

      "At Khushi, we envision a future where every child has the opportunity to thrive — physically strong, mentally aware, and emotionally balanced. We believe that a swasth bachpan (healthy childhood) leads to a swasth bhavishya (healthy future), building a stronger, happier, and more resilient India — one child at a time.",
    ],
    date: "October 25, 2025",
    category: "Children",
    image: "/images/campaigns/campaign-swasth-bachpan.png",
    likes: 0,
    comments: [],
  },

  {
    id: "empowering-communities",
    title: "Empowering Communities for a Sustainable Tomorrow",
    excerpt:
      "True transformation begins at the grassroots level — when people are equipped with the right knowledge, resources, and opportunities.",
    content: [
      "At Khushi Centre for Rehabilitation & Research, we believe that true transformation begins at the grassroots level — when people are equipped with the right knowledge, resources, and opportunities to shape their own futures. Empowering communities is not just about offering support; it's about enabling individuals to become self-reliant, resilient, and capable of driving change within their own environments.",

      "Our approach combines innovation, education, and collaboration to tackle the root causes of socio-economic challenges. Through evidence-based interventions, we address poverty, inequality, environmental degradation, and health disparities, ensuring that every initiative creates lasting impact.",

      "Programs like the Buy Back Environment, Sampoorn Bharat Yatra, and Meaningful Engagement for Youth encourage sustainable practices, strengthen environmental responsibility, and inspire young leaders to take active roles in community development.",

      "By blending scientific insight with compassion, we're creating models of sustainability that can be replicated across regions. At Khushi, we envision a future where communities thrive in harmony with nature — where every individual contributes to peace, prosperity, and progress.",

      "Empowerment, for us, means lighting the spark of change in every heart and helping it grow into a movement that transforms lives and the nation.",
    ],
    date: "October 25, 2025",
    category: "Community",
    image: "/images/campaigns/impowring.png",
    likes: 0,
    comments: [],
  },
];

/* ============================================================
   COMPONENT
============================================================ */

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [openComments, setOpenComments] = useState<string | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitSucceeded, setSubmitSucceeded] = useState(false);
  const [articleLoadError, setArticleLoadError] = useState("");
  const [likeError, setLikeError] = useState("");

  const getVoterKey = (): string => {
    if (typeof window === "undefined") return "";
    let key = localStorage.getItem("article_voter_key");
    if (!key) {
      key = crypto.randomUUID();
      localStorage.setItem("article_voter_key", key);
    }
    return key;
  };

  useEffect(() => {
    const voterKey = getVoterKey();
    void fetch(apiUrl(`/api/articles?voterKey=${encodeURIComponent(voterKey)}`), { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load articles (${res.status})`);
        return res.json();
      })
      .then((data: Array<{
        id: string;
        title: string;
        authorName: string;
        category: string;
        excerpt: string;
        content: string;
        imageUrl: string | null;
        documentUrl: string | null;
        createdAt: string;
        likes: number;
        liked: boolean;
        comments: Comment[];
      }>) => {
        const published = data.map((item) => ({
          id: item.id,
          title: item.title,
          excerpt: item.excerpt,
          content: item.content.split(/\n{2,}|\r?\n/).filter(Boolean),
          date: new Date(item.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
          category: item.category,
          image: item.imageUrl ? apiUrl(item.imageUrl) : "/images/campaigns/campaign-breast-cancer.png",
          documentUrl: item.documentUrl ? apiUrl(item.documentUrl) : undefined,
          likes: item.likes,
          comments: item.comments.map((comment) => ({
            id: comment.id,
            name: comment.name,
            text: comment.text,
            date: new Date(comment.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
          })),
        }));
        const fallbackInteractions = readFallbackInteractions();
        const fallbackArticles = initialArticles.map((article) => {
          const interaction = fallbackInteractions[article.id];
          return {
            ...article,
            likes: interaction?.liked ? article.likes + 1 : article.likes,
            comments: interaction?.comments || article.comments,
          };
        });
        setArticles([...published, ...fallbackArticles]);
        setLikedIds([
          ...data.filter((item) => item.liked).map((item) => item.id),
          ...initialArticles
            .filter((article) => fallbackInteractions[article.id]?.liked)
            .map((article) => article.id),
        ]);
      })
      .catch((err: unknown) => {
        const fallbackInteractions = readFallbackInteractions();
        setArticles(initialArticles.map((article) => {
          const interaction = fallbackInteractions[article.id];
          return {
            ...article,
            likes: interaction?.liked ? article.likes + 1 : article.likes,
            comments: interaction?.comments || article.comments,
          };
        }));
        setLikedIds(
          initialArticles
            .filter((article) => fallbackInteractions[article.id]?.liked)
            .map((article) => article.id)
        );
        setArticleLoadError(
          err instanceof Error ? err.message : "Failed to load articles"
        );
      });
  }, []);

  /* ---------------- Like handler ---------------- */

  const handleLike = async (id: string) => {
    setLikeError("");
    try {
      if (initialArticles.some((article) => article.id === id)) {
        const interactions = readFallbackInteractions();
        const current = interactions[id] || { liked: false, comments: [] };
        const liked = !current.liked;
        localStorage.setItem(
          FALLBACK_INTERACTIONS_KEY,
          JSON.stringify({ ...interactions, [id]: { ...current, liked } })
        );
        setArticles((prev) =>
          prev.map((article) =>
            article.id === id
              ? { ...article, likes: Math.max(0, article.likes + (liked ? 1 : -1)) }
              : article
          )
        );
        setLikedIds((prev) =>
          liked ? [...new Set([...prev, id])] : prev.filter((item) => item !== id)
        );
        return;
      }

      const res = await fetch(apiUrl(`/api/articles/${id}/like`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voterKey: getVoterKey() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update like");

      setArticles((prev) =>
        prev.map((article) =>
          article.id === id ? { ...article, likes: data.likes } : article
        )
      );
      setLikedIds((prev) =>
        data.liked ? [...new Set([...prev, id])] : prev.filter((item) => item !== id)
      );
    } catch (err) {
      console.error("Article like failed", err);
      setLikeError(
        err instanceof Error ? err.message : "Failed to update article like"
      );
    }
  };

  /* ---------------- Comment handler ---------------- */

  const handleAddComment = async (
    articleId: string,
    name: string,
    text: string
  ): Promise<void> => {
    if (!text.trim()) return;
    if (initialArticles.some((article) => article.id === articleId)) {
      const interactions = readFallbackInteractions();
      const current = interactions[articleId] || { liked: false, comments: [] };
      const comment: Comment = {
        id: crypto.randomUUID(),
        name: name.trim() || "Anonymous",
        text: text.trim(),
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      localStorage.setItem(
        FALLBACK_INTERACTIONS_KEY,
        JSON.stringify({
          ...interactions,
          [articleId]: { ...current, comments: [...current.comments, comment] },
        })
      );
      setArticles((prev) =>
        prev.map((article) =>
          article.id === articleId
            ? { ...article, comments: [...article.comments, comment] }
            : article
        )
      );
      return;
    }

    try {
      const res = await fetch(apiUrl(`/api/articles/${articleId}/comments`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, text }),
      });
      const comment = await res.json();
      if (!res.ok) throw new Error(comment.error || "Failed to add comment");

      setArticles((prev) =>
        prev.map((article) =>
          article.id === articleId
            ? {
                ...article,
                comments: [
                  ...article.comments,
                  {
                    id: comment.id,
                    name: comment.name,
                    text: comment.text,
                    date: new Date(comment.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }),
                  },
                ],
              }
            : article
        )
      );
    } catch (err) {
      console.error("Article comment failed", err);
      throw err;
    }
  };

  const handleArticleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitLoading(true);
    setSubmitMessage("");
    setSubmitSucceeded(false);

    try {
      const form = event.currentTarget;
      const res = await fetch(apiUrl("/api/articles"), {
        method: "POST",
        body: new FormData(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit article");

      setSubmitMessage("Article submitted successfully. Admin approval is required before publication.");
      setSubmitSucceeded(true);
      form.reset();
    } catch (err) {
      setSubmitMessage(err instanceof Error ? err.message : "Failed to submit article");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <>
      {/* ===== Banner ===== */}

      <section className="relative isolate w-full bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Articles
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-white/90">
            Stories, insights, and updates from Khushi Centre for
            Rehabilitation &amp; Research.
          </p>
        </div>
      </section>

      {/* ===== Articles List ===== */}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Writing"
          title="Latest Articles"
          subtitle="Explore our latest thoughts, reports, and field stories."
        />

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setSubmitMessage("");
              setSubmitOpen(true);
            }}
            className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-brand-dark"
          >
            Submit Your Article
          </button>
        </div>

        {articleLoadError && (
          <p role="status" className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {articleLoadError}. Showing sample articles; their likes and comments are saved on this device.
          </p>
        )}

        {submitOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-article-title"
          >
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 id="submit-article-title" className="text-2xl font-bold text-gray-900">
                    Submit an Article
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Share your details and article for Khushi Centre team review.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitOpen(false)}
                  className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close article form"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleArticleSubmit} className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-gray-700">
                  Your Name *
                  <input name="authorName" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  Email Address *
                  <input name="authorEmail" type="email" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  Phone Number
                  <input name="phone" type="tel" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  Category *
                  <select name="category" required defaultValue="" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm">
                    <option value="" disabled>Select category</option>
                    <option>Health</option>
                    <option>Children</option>
                    <option>Community</option>
                    <option>Education</option>
                    <option>Environment</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Article Title *
                  <input name="title" required maxLength={255} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
                </label>
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Short Summary *
                  <textarea name="excerpt" required rows={3} maxLength={500} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
                </label>
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Article Content *
                  <textarea name="content" required rows={8} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
                </label>
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Cover Image (optional)
                  <input name="image" type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-gray-100 file:px-4 file:py-2" />
                </label>
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Full Article File (PDF or image, optional)
                  <input name="document" type="file" accept="application/pdf,image/png,image/jpeg,image/webp,image/gif" className="mt-1 block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-gray-100 file:px-4 file:py-2" />
                  <span className="mt-1 block text-xs font-normal text-gray-500">
                    Upload a complete PDF or image. Approved users will open it with Read More.
                  </span>
                </label>

                {submitMessage && (
                  <div className={`rounded-lg border px-4 py-3 text-sm sm:col-span-2 ${
                    submitSucceeded
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}>
                    {submitMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitLoading}
                  className="rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60 sm:col-span-2"
                >
                  {submitLoading ? "Submitting..." : "Submit for Admin Approval"}
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="mt-12 space-y-16">
          {articles.map((article) => {
            const isLiked = likedIds.includes(article.id);
            const isCommentsOpen = openComments === article.id;

            return (
              <article
                key={article.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                <div className="grid gap-8 md:grid-cols-2">

                  {/* ================= IMAGE ================= */}

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">

                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain"
                    />

                  </div>

                  {/* ================= CONTENT ================= */}

                  <div className="flex flex-col justify-center p-6 md:p-8">
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand">
                      {article.category}
                    </span>

                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {article.title}
                    </h2>

                    <p className="mt-2 text-xs text-gray-400">
                      {article.date}
                    </p>

                    <p className="mt-4 text-gray-600">
                      {article.excerpt}
                    </p>
                    {article.documentUrl && (
                      <a
                        href={article.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
                      >
                        Read More
                        <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* ================= FULL CONTENT ================= */}

                <div className="border-t border-gray-100 px-6 py-8 md:px-8">

                  <div className="space-y-4 text-gray-700">
                    {article.content.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {/* ===== Like + Comment buttons ===== */}

                  <div className="mt-8 flex items-center gap-6 border-t border-gray-100 pt-6">

                    {/* Like */}

                    <button
                      onClick={() => handleLike(article.id)}
                      aria-pressed={isLiked}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${isLiked
                          ? "bg-brand text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                      <Heart
                        aria-hidden="true"
                        className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`}
                      />

                      {isLiked ? "Liked" : "Like"}

                      <span className="ml-1 rounded-full bg-white/30 px-2 text-xs">
                        {article.likes}
                      </span>
                    </button>

                    {/* Comments */}

                    <button
                      onClick={() =>
                        setOpenComments(
                          isCommentsOpen ? null : article.id
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
                    >
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                      Comments

                      <span className="ml-1 rounded-full bg-white px-2 text-xs">
                        {article.comments.length}
                      </span>
                    </button>
                  </div>

                  {likeError && (
                    <p role="alert" className="mt-3 text-sm text-rose-700">
                      {likeError}
                    </p>
                  )}

                  {/* ===== Comments Section ===== */}

                  {isCommentsOpen && (
                    <CommentSection
                      articleId={article.id}
                      comments={article.comments}
                      onSubmit={handleAddComment}
                    />
                  )}

                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

/* ============================================================
   COMMENT SECTION
============================================================ */

function CommentSection({
  articleId,
  comments,
  onSubmit,
}: {
  articleId: string;
  comments: Comment[];
  onSubmit: (
    articleId: string,
    name: string,
    text: string
  ) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      await onSubmit(articleId, name, text);
      setName("");
      setText("");
      setFeedback("Thanks for your comment!");
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to add comment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-8 rounded-2xl bg-gray-50 p-6">

      <h3 className="text-lg font-semibold text-gray-900">
        Comments ({comments.length})
      </h3>

      {/* Existing comments */}

      <div className="mt-4 space-y-4">

        {comments.length === 0 && (
          <p className="text-sm text-gray-500">
            Be the first to comment.
          </p>
        )}

        {comments.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-gray-200 bg-white p-4"
          >
            <div className="flex items-center justify-between">

              <span className="font-medium text-gray-900">
                {c.name}
              </span>

              <span className="text-xs text-gray-400">
                {c.date}
              </span>

            </div>

            <p className="mt-2 text-sm text-gray-700">
              {c.text}
            </p>
          </div>
        ))}

      </div>

      {/* Comment form */}

      <form
        onSubmit={submit}
        className="mt-6 space-y-3"
      >

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          rows={3}
          placeholder="Write your comment…"
          className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />

        <div className="flex items-center justify-between">

          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-brand px-5 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Posting..." : "Post Comment"}
          </button>

          {feedback && (
            <span role={feedback.startsWith("Thanks") ? "status" : "alert"} className="text-sm text-gray-600">
              {feedback}
            </span>
          )}

        </div>

      </form>
    </div>
  );
}