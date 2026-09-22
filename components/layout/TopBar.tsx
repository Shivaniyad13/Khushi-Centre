import Link from "next/link";
import { siteConfig } from "@/data/site";
import SocialIcon from "./SocialIcons";

export default function TopBar() {
  const {
    phone,
    email,
    regAddress,
    headOffice,
    socials,
  } = siteConfig.topBar;

  const telHref = "tel:" + phone.replace(/\s/g, "");

  return (
    <div className="hidden bg-brand-dark text-white md:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-[13px] sm:px-6 lg:px-8">

        {/* Left Side */}
        <div className="flex items-center gap-5">

          {/* Phone */}
          {phone && (
            <a
              href={telHref}
              className="flex items-center gap-2 hover:text-white/80"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2z" />
              </svg>

              {phone}
            </a>
          )}

          {/* Email */}
          {email && (
            <a
              href={"mailto:" + email}
              className="flex items-center gap-2 hover:text-white/80"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />
              </svg>

              {email}
            </a>
          )}

          {/* Registration Address */}
          {regAddress && (
            <span className="hidden text-white/90 lg:inline">
              <strong>Reg. Address:</strong> {regAddress}
            </span>
          )}

          {/* Head Office */}
          {headOffice && (
            <span className="hidden text-white/90 xl:inline">
              <strong>Head Office:</strong> {headOffice}
            </span>
          )}
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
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