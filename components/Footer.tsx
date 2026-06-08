import Link from "next/link";
import { CONTACT_INFO, NAV_LINKS, SITE_NAME } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800/50 bg-gray-950 text-gray-400">
      <div className="section-container py-16 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-lg font-semibold tracking-tight text-white">
              {SITE_NAME}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Professional eyeglass, sunglasses, and frame repair in Edmonton,
              Alberta. Trusted local service on Whyte Ave.
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-gray-500">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline-light text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-gray-500">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.email}</li>
              <li>{CONTACT_INFO.address}</li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-gray-500">Hours</h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              {CONTACT_INFO.hours.map((hour) => (
                <li key={hour}>{hour}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>
            &copy; {currentYear} {SITE_NAME}. Serving Edmonton, Alberta.
          </p>
        </div>
      </div>
    </footer>
  );
}
