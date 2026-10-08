"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setMobileDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[84px] lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex h-full shrink-0 items-center py-2">
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            priority
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => {
            const highlighted = item.highlight;

            /* ---- Highlighted pill button (Campaign) ---- */
            if (highlighted) {
              return (
                <li key={item.href} className="ml-2">
                  <Link
                    href={item.href}
                    className={
                      "relative inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold text-white shadow-md transition-colors " +
                      (isActive(item.href)
                        ? "bg-brand-dark"
                        : "bg-brand hover:bg-brand-dark")
                    }
                  >
                    {/* Pulsing ring behind the button */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-brand opacity-60 animate-ping [animation-duration:2.4s]"
                    />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            }

            /* ---- Normal nav item ---- */
            return (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={
                    "inline-flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium transition-colors " +
                    (isActive(item.href)
                      ? "text-brand"
                      : "text-gray-800 hover:text-brand")
                  }
                >
                  {item.label}
                  {item.children && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180"
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </Link>

                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-[220px] overflow-hidden rounded-md border border-gray-100 bg-white py-2 shadow-lg">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={
                              "block px-4 py-2 text-sm transition-colors " +
                              (pathname === child.href
                                ? "bg-brand/5 font-medium text-brand"
                                : "text-gray-700 hover:bg-gray-50 hover:text-brand")
                            }
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          {/* ✅ SUPPORT US — Desktop (gradient rose-orange) */}
          <Link
            href={siteConfig.donate.href}
            className="hidden rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:from-rose-600 hover:to-orange-600 lg:inline-flex"
          >
            {siteConfig.donate.label}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-gray-800 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={
          "overflow-hidden border-t border-gray-100 bg-white transition-[max-height] duration-300 lg:hidden " +
          (open ? "max-h-[90dvh]" : "max-h-0")
        }
      >
        <ul className="mx-auto flex max-h-[90dvh] max-w-7xl flex-col overflow-y-auto px-4 py-2 sm:px-6">
          {siteConfig.nav.map((item) => {
            const highlighted = item.highlight;

            /* ---- Highlighted pill button (Campaign) — mobile ---- */
            if (highlighted) {
              return (
                <li key={item.href} className="py-3">
                  <Link
                    href={item.href}
                    className={
                      "relative flex w-full items-center justify-center rounded-full px-6 py-3 text-center text-sm font-semibold text-white shadow-md transition-colors " +
                      (isActive(item.href)
                        ? "bg-brand-dark"
                        : "bg-brand hover:bg-brand-dark")
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-brand opacity-60 animate-ping [animation-duration:2.4s]"
                    />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            }

            /* ---- Normal item ---- */
            return (
              <li key={item.href}>
                {item.children ? (
                  <>
                    <button
                      onClick={() =>
                        setMobileDropdown((prev) =>
                          prev === item.href ? null : item.href
                        )
                      }
                      className="flex w-full items-center justify-between border-b border-gray-100 py-3 text-left text-[15px] font-medium text-gray-800"
                    >
                      {item.label}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className={
                          "h-4 w-4 transition-transform duration-200 " +
                          (mobileDropdown === item.href ? "rotate-180" : "")
                        }
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <ul
                      className={
                        "overflow-hidden border-b border-gray-100 transition-[max-height] duration-300 " +
                        (mobileDropdown === item.href
                          ? "max-h-[500px]"
                          : "max-h-0")
                      }
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={
                              "block py-2 pl-6 pr-2 text-sm " +
                              (pathname === child.href
                                ? "font-medium text-brand"
                                : "text-gray-600")
                            }
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={
                      "block border-b border-gray-100 py-3 text-[15px] font-medium " +
                      (isActive(item.href) ? "text-brand" : "text-gray-800")
                    }
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}

          {/* ✅ SUPPORT US — Mobile (gradient rose-orange) */}
          <li className="py-4">
            <Link
              href={siteConfig.donate.href}
              className="block rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-md transition hover:from-rose-600 hover:to-orange-600"
            >
              {siteConfig.donate.label}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}