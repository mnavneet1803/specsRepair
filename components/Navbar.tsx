"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_INFO, NAV_LINKS, PHONE_HREF, SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

function isNavLinkActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return pathname === "/";
  if (href.startsWith("/contact")) return pathname === "/contact";
  return pathname === href;
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/85 shadow-soft backdrop-blur-xl backdrop-saturate-150">
      <nav
        className="section-container flex min-h-[4.5rem] items-center justify-between gap-4 py-3 lg:min-h-[5rem]"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="shrink-0 text-lg font-semibold leading-snug tracking-tight text-gray-950 sm:text-xl lg:text-[1.3rem]"
        >
          {SITE_NAME}
        </Link>

        <ul className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "link-underline rounded-lg px-4 py-2.5 text-base font-semibold leading-none transition-colors duration-200",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
                  isNavLinkActive(link.href, pathname)
                    ? "bg-brand-50 text-brand-700"
                    : "text-gray-800 hover:bg-gray-50 hover:text-brand-700"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={PHONE_HREF} className="btn-outline gap-2 rounded-lg px-5 text-base font-semibold">
            <PhoneIcon className="h-5 w-5 shrink-0" aria-hidden />
            Call Now
          </a>
          <Link
            href="/contact#repair-request"
            className="btn-primary rounded-lg px-5 text-base font-semibold"
          >
            Request Repair
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex min-h-[3rem] min-w-[3rem] items-center justify-center rounded-lg border border-gray-300",
            "text-gray-800 transition-colors hover:bg-gray-50 lg:hidden",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <CloseIcon className="h-7 w-7" aria-hidden />
          ) : (
            <MenuIcon className="h-7 w-7" aria-hidden />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-gray-200 bg-white lg:hidden"
        >
          <ul className="section-container space-y-1 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex min-h-[3rem] items-center rounded-lg px-4 text-lg font-semibold",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
                    isNavLinkActive(link.href, pathname)
                      ? "bg-brand-50 text-brand-700"
                      : "text-gray-800 hover:bg-gray-50"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="section-container space-y-3 border-t border-gray-100 pb-6 pt-4">
            <a
              href={PHONE_HREF}
              className="btn-outline min-h-[3.25rem] w-full gap-2 rounded-lg text-lg font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              <PhoneIcon className="h-5 w-5 shrink-0" aria-hidden />
              Call Now — {CONTACT_INFO.phone}
            </a>
            <Link
              href="/contact#repair-request"
              className="btn-primary min-h-[3.25rem] w-full rounded-lg text-lg font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              Request Repair
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  );
}
