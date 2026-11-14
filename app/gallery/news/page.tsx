import Image from "next/image";
import Link from "next/link";

// ============================================================
// 📰 SAARI NEWS — sirf verified items
// ============================================================
type NewsItem = {
  id: string;
  title: string;
  source: string;
  date: string;
  year: number;
  excerpt: string;
  link?: string;
  category: "health" | "disaster" | "community" | "education";
  featured?: boolean;
};

const newsItems: NewsItem[] = [
  {
    id: "sikkim-earthquake-relief-2012",
    title: "Relief & Rehabilitation of Earthquake in Sikkim",
    source: "Khushi Centre for Rehabilitation & Research",
    date: "Jan 2012 — Jan 2013",
    year: 2012,
    excerpt:
      "A one-year project for rehabilitation of earthquake-affected families in North Sikkim, addressing mental trauma and environmental health hazards across the region. The initiative provided preventive, curative, and rehabilitative health care services to the disaster-affected population.",
    link: "https://khushicentre.in/",
    category: "disaster",
    featured: true,
  },
  {
    id: "baichung-yuvraj-2012",
    title:
      "Baichung Bhutia Thanks Yuvraj Singh for Standing by Sikkim Earthquake Victims",
    source: "Zee News / PTI",
    date: "09 Jan 2012",
    year: 2012,
    excerpt:
      "At a function organised by Khushi Centre for Rehabilitation & Research, Baichung Bhutia expressed gratitude to Yuvraj Singh for donating his bat to raise funds for Sikkim earthquake victims. Other cricketers also contributed jerseys and memorabilia to support the cause.",
    category: "disaster",
  },
  {
    id: "jnu-kcrr-2012",
    title:
      "JNU's KCRR Engages Earthquake Affected in Post-Disaster Deliberations",
    source: "Sikkim Now",
    date: "06 Mar 2012",
    year: 2012,
    excerpt:
      "KCRR of Jawaharlal Nehru University organised a special interactive programme for earthquake-affected people of North Sikkim at Lingzya, focusing on long-term rehabilitation and community resilience.",
    link: "https://sikkimnow.blogspot.com/2012/03/jnus-kcrr-engages-earthquake-affected.html",
    category: "disaster",
  },
  {
    id: "sampoorn-bharat-yatra-2018",
    title:
      "Sampoorn Bharat Yatra 2018-19 — For Peace, Prosperity and Resilience",
    source: "Khushi Centre",
    date: "2018 — 2019",
    year: 2018,
    excerpt:
      "A national integration and development initiative dedicated to strengthening the spirit of unity and resilience across India, bringing together communities from urban and rural regions.",
    link: "https://khushicentre.in/",
    category: "community",
  },
  {
    id: "green-ribbon-2025",
    title: "Green Ribbon Campaign — Mental Health Awareness",
    source: "Khushi Centre",
    date: "25 Oct 2025",
    year: 2025,
    excerpt:
      "A flagship initiative to break the silence around mental health, reaching schools, colleges, and communities across Delhi NCR with awareness programmes and support networks.",
    category: "health",
  },
  {
    id: "swasth-bachpan-2025",
    title:
      "Building Healthier Futures — Swasth Bachpan Swasth Bhavishya Abhiyan",
    source: "Khushi Centre",
    date: "25 Oct 2025",
    year: 2025,
    excerpt:
      "A nationwide campaign covering preventive healthcare, nutrition, hygiene, and community participation for children across India, working towards a healthier generation.",
    category: "health",
  },
  {
    id: "sustainable-tomorrow-2025",
    title: "Empowering Communities for a Sustainable Tomorrow",
    source: "Khushi Centre",
    date: "25 Oct 2025",
    year: 2025,
    excerpt:
      "Programmes like Buy Back Environment, Sampoorn Bharat Yatra, and Meaningful Engagement for Youth encourage sustainable practices and self-reliant communities.",
    category: "community",
  },
  {
    id: "joy-of-giving-2009",
    title: "Joy of Giving Week 2009",
    source: "Times of India",
    date: "05 Sep 2009",
    year: 2009,
    excerpt:
      "An event organised by Khushi at Cibo, New Delhi — celebrating the spirit of giving, sharing, and community support in the capital.",
    category: "community",
  },
];

// Category display labels
const categoryLabels: Record<NewsItem["category"], string> = {
  health: "HEALTH",
  disaster: "DISASTER RELIEF",
  community: "COMMUNITY",
  education: "EDUCATION",
};

export const metadata = {
  title: "News | Khushi Centre for Rehabilitation & Research",
  description:
    "Latest news, press coverage, and media mentions of Khushi Centre for Rehabilitation & Research.",
};

export default function NewsPage() {
  // Split stories for newspaper layout
  const lead = newsItems.find((n) => n.featured) || newsItems[0];
  const rest = newsItems.filter((n) => n.id !== lead.id);

  // Secondary stories (immediately after lead)
  const secondary = rest.slice(0, 2);
  const tertiary = rest.slice(2, 5);
  const remaining = rest.slice(5);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* ============================================================
          MASTHEAD — Newspaper Title Block
      ============================================================ */}
      <section className="border-b-4 border-double border-gray-900 bg-white pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top bar — edition info */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-300 pb-2 text-[10px] font-medium uppercase tracking-widest text-gray-600 sm:text-xs">
            <span>Since  2008–2026</span>
            <span className="hidden sm:inline">New Delhi Edition</span>
            {/* <span>{today}</span> */}
          </div>

          {/* Masthead */}
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <Image
              src="/images/logo.png"
              alt="Khushi Centre for Rehabilitation & Research"
              width={80}
              height={80}
              className="h-16 w-16 object-contain"
            />

            <h1
              className="text-4xl font-bold uppercase tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Khushi Centre
            </h1>

            <div className="flex items-center gap-3 text-gray-700">
              <span className="h-px w-8 bg-gray-400" />
              <p className="text-xs font-medium uppercase tracking-[0.3em] sm:text-sm">
                for Rehabilitation & Research
              </p>
              <span className="h-px w-8 bg-gray-400" />
            </div>

            <p
              className="mt-2 max-w-2xl text-sm italic text-gray-600 sm:text-base"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              "In the Service of Humanity — Since 2008"
            </p>
          </div>

          {/* Bottom rule */}
          <div className="border-t border-gray-900" />
          <div className="mt-1 border-t border-gray-900" />
        </div>
      </section>

      {/* ============================================================
          SECTION KICKER BAR
      ============================================================ */}
      <div className="border-b border-gray-300 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-gray-700 sm:text-xs lg:px-8">
          <span>Press Coverage</span>
          <span className="h-1 w-1 rounded-full bg-gray-400" />
          <span>Community Updates</span>
          <span className="h-1 w-1 rounded-full bg-gray-400" />
          <span>Field Reports</span>
        </div>
      </div>

      {/* ============================================================
          LEAD STORY — Full Width Feature
      ============================================================ */}
      <section className="border-b border-gray-300 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Kicker */}
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gray-900" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-900">
                {categoryLabels[lead.category]} · Lead Story
              </span>
              <span className="h-px w-12 bg-gray-900" />
            </div>

            {/* Headline */}
            <h2
              className="mx-auto max-w-5xl text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {lead.title}
            </h2>

            {/* Byline */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-widest text-gray-600">
              <span>By {lead.source}</span>
              <span className="h-1 w-1 rounded-full bg-gray-400" />
              <span>{lead.date}</span>
            </div>
          </div>

          {/* Body — two columns */}
          <div className="mx-auto mt-10 max-w-4xl">
            <p
              className="text-base leading-relaxed text-gray-800 sm:text-lg"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {lead.excerpt}
            </p>

            {lead.link && (
              <div className="mt-8 text-center">
                <Link
                  href={lead.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b-2 border-gray-900 pb-1 text-sm font-bold uppercase tracking-widest text-gray-900 transition hover:border-brand hover:text-brand"
                >
                  Continue Reading
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECONDARY STORIES — 2 Column
      ============================================================ */}
      {secondary.length > 0 && (
        <section className="border-b border-gray-300 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
              {secondary.map((item, idx) => (
                <article
                  key={item.id}
                  className={
                    idx === 1
                      ? "md:border-l md:border-gray-300 md:pl-12"
                      : ""
                  }
                >
                  {/* Kicker */}
                  <div className="mb-4 flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
                      {categoryLabels[item.category]}
                    </span>
                    <span className="h-px flex-1 bg-gray-300" />
                    <span className="text-xs uppercase tracking-widest text-gray-500">
                      {item.year}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3
                    className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {item.title}
                  </h3>

                  {/* Byline */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-gray-600">
                    <span>{item.source}</span>
                    <span className="h-1 w-1 rounded-full bg-gray-400" />
                    <span>{item.date}</span>
                  </div>

                  {/* Body */}
                  <p
                    className="mt-5 text-base leading-relaxed text-gray-800"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {item.excerpt}
                  </p>

                  {item.link && (
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-900 transition hover:text-brand"
                    >
                      Read Full Story →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TERTIARY STORIES — 3 Column
      ============================================================ */}
      {tertiary.length > 0 && (
        <section className="border-b border-gray-300 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {tertiary.map((item, idx) => (
                <article
                  key={item.id}
                  className={
                    idx > 0
                      ? "lg:border-l lg:border-gray-300 lg:pl-8"
                      : ""
                  }
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand">
                      {categoryLabels[item.category]}
                    </span>
                    <span className="h-px flex-1 bg-gray-300" />
                  </div>

                  <h4
                    className="text-xl font-bold leading-tight text-gray-900"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {item.title}
                  </h4>

                  <div className="mt-2 text-[10px] uppercase tracking-widest text-gray-500">
                    {item.source} · {item.date}
                  </div>

                  <p
                    className="mt-3 text-sm leading-relaxed text-gray-800"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {item.excerpt}
                  </p>

                  {item.link && (
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-xs font-bold uppercase tracking-widest text-gray-900 transition hover:text-brand"
                    >
                      Read More →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          ARCHIVE — Vertical Stream (one after another)
      ============================================================ */}
      {remaining.length > 0 && (
        <section className="border-b border-gray-300 bg-white py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* Section title */}
            <div className="mb-10 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-gray-700">
                From the Archive
              </span>
              <div className="mx-auto mt-3 h-px w-20 bg-gray-900" />
            </div>

            {/* Vertical stream */}
            <div className="space-y-12">
              {remaining.map((item) => (
                <article
                  key={item.id}
                  className="border-b border-gray-200 pb-12 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
                    {/* Left — Year block */}
                    <div className="shrink-0 sm:w-32 sm:text-right">
                      <div
                        className="text-4xl font-bold leading-none text-gray-900 sm:text-5xl"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {item.year}
                      </div>
                      <div className="mt-2 text-[10px] uppercase tracking-widest text-gray-500">
                        {categoryLabels[item.category]}
                      </div>
                    </div>

                    {/* Right — Content */}
                    <div className="flex-1 sm:border-l sm:border-gray-300 sm:pl-10">
                      <h4
                        className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {item.title}
                      </h4>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500">
                        <span>{item.source}</span>
                        <span className="h-1 w-1 rounded-full bg-gray-400" />
                        <span>{item.date}</span>
                      </div>

                      <p
                        className="mt-4 text-base leading-relaxed text-gray-800"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {item.excerpt}
                      </p>

                      {item.link && (
                        <Link
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-900 transition hover:text-brand"
                        >
                          Read Full Story →
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          AS FEATURED IN — Old Newspaper Box
      ============================================================ */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-gray-900 p-8 sm:p-12">
            <div className="mb-8 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-gray-700">
                As Featured In
              </p>
              <div className="mx-auto mt-3 h-px w-20 bg-gray-900" />
            </div>

            <div className="grid grid-cols-2 items-center gap-x-8 gap-y-6 text-center sm:grid-cols-3 lg:grid-cols-5">
              {[
                "The Times of India",
                "Zee News",
                "PTI",
                "Sikkim Now",
                "Khushi Centre",
              ].map((outlet) => (
                <div
                  key={outlet}
                  className="text-sm font-bold uppercase tracking-wider text-gray-800"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  {outlet}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CLOSING — Editorial Note
      ============================================================ */}
      <section className="border-t-4 border-double border-gray-900 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-gray-700">
            An Appeal
          </p>

          <h2
            className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            "Your support writes the next headline."
          </h2>

          <p
            className="mt-6 text-lg leading-relaxed text-gray-700"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Every story on this page began with someone who chose to care.
            Join us in writing the next chapter of Khushi Centre&apos;s journey.
          </p>

          <Link
            href="https://support.khushicentre.in/"
            className="mt-8 inline-flex items-center gap-2 border-b-2 border-gray-900 pb-1 text-sm font-bold uppercase tracking-widest text-gray-900 transition hover:border-brand hover:text-brand"
          >
            Support Our Work
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path
                d="M5 12h14M12 5l7 7-7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}