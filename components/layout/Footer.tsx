import Link from "next/link";
import { siteConfig } from "@/data/site";

/* -------------------- DATA -------------------- */
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "Image Gallery", href: "/gallery" },
  // { label: "Video Gallery", href: "/gallery" },
  { label: "Campaigns", href: "/campaign" },
  { label: "Contact us", href: "/contact-us" },
];

const programmes = [
  { label: "Healthcare", href: "/our-programme/healthcare" },
  { label: "Education", href: "/our-programme/education" },
  { label: "Agriculture", href: "/our-programme/agriculture" },
  { label: "Livestock", href: "/our-programme/livestock" },
  { label: "Disaster", href: "/our-programme/disaster" },
  { label: "Sustainability", href: "/our-programme/sustainability" },
];

const contact = {
  phones: ["+91-9217396124"],
  whatsapp: "+91-9217396124",
  emails: ["admin@khushicentre.in", "khushicentre@gmail.com"],
  "reg:address":
    "65/4/2, Sant Kirandass Ashram, Jaunti, New Delhi – 110081, India",
  "head office":
    "GRS India Group, B-14, Sector 64, Noida, Uttar Pradesh 201309",
  "branch office":
    "40, Hanuman Lane, 1st Floor, Near Hanuman Mandir, Connaught Place, New Delhi – 110001, India",
};

const tagline =
  "From Challenge to Change — building a sustainable, self-reliant future for communities across Bharat.";

/* ---------------------------------------------- */

/* ---------- Social icon component ---------- */
function SocialIcon({ icon }: { icon: string }) {
  const cls = "h-4 w-4";

  switch (icon) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.5-3.9 3.79-3.9 1.1 0 2.25.2 2.25.2v2.47h-1.27c-1.25 0-1.64.78-1.64 1.58V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
        </svg>
      );

    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={cls}
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );

    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
        </svg>
      );

    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
          <path d="M18.9 2H22l-7.6 8.7L23 22h-6.9l-5.4-7.1L4.5 22H1.4l8.1-9.3L1 2h7l4.9 6.4L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Footer() {
  const { logo, topBar } = siteConfig;

  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-[#2d5016] via-[#254312] to-[#1a300c] text-white">

      {/* Top bright green line */}
      <div className="relative h-1 w-full bg-gradient-to-r from-transparent via-lime-300 to-transparent" />

      {/* Subtle glow blobs */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">

        <div className="grid gap-12 lg:grid-cols-12">

          {/* ---------- Brand column ---------- */}
          <div className="lg:col-span-4">

            <Link
              href="/"
              className="inline-flex items-center"
            >
              <img
                src="/images/logo-footer.png"
                alt={logo.alt}
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/90">
              {tagline}
            </p>

            {/* Follow us */}
            <div className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-300">
                Follow us
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {topBar.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-300 hover:bg-lime-400 hover:text-[#2d5016] hover:shadow-lg hover:shadow-lime-400/40"
                  >
                    <SocialIcon icon={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ================================================= */}
          {/* MOBILE: QUICK LINKS + PROGRAMME SIDE BY SIDE */}
          {/* DESKTOP: NORMAL COLUMNS */}
          {/* ================================================= */}

          <div className="grid grid-cols-2 gap-6 lg:contents">

            {/* ---------- Quick Links ---------- */}
            <div className="lg:col-span-2">

              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-300">
                Quick Links
              </h3>

              <ul className="mt-5 space-y-3 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-white/90 transition-colors hover:text-lime-300"
                    >
                      <span className="h-px w-0 bg-lime-300 transition-all duration-300 group-hover:w-3" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ---------- Our Programme ---------- */}
            <div className="lg:col-span-3">

              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-300">
                Our Programme
              </h3>

              <ul className="mt-5 space-y-3 text-sm">
                {programmes.map((p) => (
                  <li key={p.label}>
                    <Link
                      href={p.href}
                      className="group inline-flex items-center gap-2 text-white/90 transition-colors hover:text-lime-300"
                    >
                      <span className="h-px w-0 bg-lime-300 transition-all duration-300 group-hover:w-3" />
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ---------- Get in Touch ---------- */}
          <div className="lg:col-span-3">

            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-300">
              Get in Touch
            </h3>

            <ul className="mt-5 space-y-4 text-sm">

              {/* Phones */}
              <li className="flex gap-3">

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-lime-300 backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
                  </svg>
                </span>

                <div className="flex flex-col gap-1">
                  {contact.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/[^+\d]/g, "")}`}
                      className="text-white/90 transition-colors hover:text-lime-300"
                    >
                      {num}
                    </a>
                  ))}
                </div>

              </li>

              {/* WhatsApp */}
              <li className="flex gap-3">

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-lime-300 backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M20.5 3.5A11 11 0 0 0 3 17l-1 5 5-1a11 11 0 0 0 13.5-17.5Zm-8.6 17c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.1s-.8.9-1 1.1c-.2.2-.4.2-.7.1a7.3 7.3 0 0 1-3.6-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5s-.7-1.7-.9-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3c.1.2 2 3.1 4.9 4.4 1.8.8 2.5.8 3.4.7.6-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z" />
                  </svg>
                </span>

                <a
                  href={`https://wa.me/${contact.whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 transition-colors hover:text-lime-300"
                >
                  {contact.whatsapp}
                </a>

              </li>

              {/* Emails */}
              <li className="flex gap-3">

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-lime-300 backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m2 7 10 6 10-6" />
                  </svg>
                </span>

                <div className="flex flex-col gap-1 break-all">
                  {contact.emails.map((em) => (
                    <a
                      key={em}
                      href={`mailto:${em}`}
                      className="text-white/90 transition-colors hover:text-lime-300"
                    >
                      {em}
                    </a>
                  ))}
                </div>

              </li>

              {/* Registered Address */}
              <li className="flex gap-3">

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-lime-300 backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>

                <div className="leading-relaxed">
                  <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-wider text-lime-300">
                    Registered Address
                  </p>

                  <span className="text-white/90">
                    {contact["reg:address"]}
                  </span>
                </div>

              </li>

              {/* Head Office */}
              <li className="flex gap-3">

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-lime-300 backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01" />
                  </svg>
                </span>

                <div className="leading-relaxed">
                  <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-wider text-lime-300">
                    Head Office
                  </p>

                  <span className="text-white/90">
                    {contact["head office"]}
                  </span>
                </div>

              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="relative border-t border-white/15">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-white/80 sm:flex-row sm:px-6 lg:px-8">

          <p>
            Khushi Centre for Rehabilitation & Research. All Rights Reserved.
          </p>

          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-lime-300"
          >
            Privacy Policy
          </Link>

        </div>

      </div>

    </footer>
  );
}