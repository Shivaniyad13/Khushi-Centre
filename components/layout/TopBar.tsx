import Link from "next/link";
import { siteConfig } from "@/data/site";
import SocialIcon from "./SocialIcons";

export default function TopBar() {
  const { phone, email, office, socials } = siteConfig.topBar;

  const telHref = "tel:" + phone.replace(/\s/g, "");

  return (
    <div className="bg-brand-dark text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-2 text-[11px] sm:px-4 sm:text-[12px] md:flex-nowrap md:gap-5 md:py-0 md:text-[13px] lg:px-8">

        {/* Left Side */}
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5">

          {/* Phone */}
          {phone && (
            <a
              href={telHref}
              className="flex shrink-0 items-center gap-1.5 hover:text-white/80"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5 shrink-0"
              >
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2z" />
              </svg>

              <span>{phone}</span>
            </a>
          )}

          {/* Email */}
          {email && (
            <a
              href={"mailto:" + email}
              className="flex min-w-0 items-center gap-1.5 hover:text-white/80"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5 shrink-0"
              >
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />
              </svg>

              <span className="truncate">{email}</span>
            </a>
          )}

          {/* Office */}
          {office && (
            <span className="flex items-center gap-1.5 text-white/90">
              <strong>Office:</strong>
              <span>{office}</span>
            </span>
          )}
        </div>

        {/* Social Icons */}
        <div className="flex shrink-0 items-center gap-2">
          {socials.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="hover:text-white/70"
            >
              <SocialIcon name={s.icon} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}