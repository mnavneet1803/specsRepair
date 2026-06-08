"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_INFO, PHONE_HREF, WHATSAPP_HREF } from "@/lib/constants";
import { cn } from "@/lib/utils";

const REPAIR_REQUEST_HREF = "/contact#repair-request";

const mobileBarClassName = cn(
  "fixed inset-x-0 bottom-0 z-50 max-lg:block lg:hidden",
  "border-t border-gray-200/80 bg-white/95 shadow-soft backdrop-blur-md",
  "px-3 pt-3",
  "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
  "pl-[max(0.75rem,env(safe-area-inset-left))]",
  "pr-[max(0.75rem,env(safe-area-inset-right))]"
);

export default function ConversionBar() {
  const pathname = usePathname();
  const isRepairPage = pathname === "/contact";

  return (
    <>
      <div
        className={cn(mobileBarClassName, "mobile-contact-bar-enter")}
        role="region"
        aria-label="Quick contact actions"
      >
        <div
          className="mx-auto flex max-w-lg gap-2"
          role="group"
          aria-label="Contact options"
        >
          <a
            href={PHONE_HREF}
            className="btn-primary min-h-[3.25rem] flex-1 flex-col gap-1 rounded-xl px-2 text-xs sm:text-sm"
          >
            <PhoneIcon className="h-5 w-5 shrink-0" aria-hidden />
            <span className="text-xs font-bold leading-none sm:text-sm">Call Now</span>
          </a>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-[3.25rem] flex-1 flex-col items-center justify-center gap-1 rounded-xl border border-gray-200 bg-white px-2 text-gray-800 shadow-sm",
              "transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out",
              "hover:-translate-y-px hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm active:translate-y-0",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            )}
            aria-label={`Message us on WhatsApp at ${CONTACT_INFO.phone}`}
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25A55F]" aria-hidden />
            <span className="text-xs font-bold leading-none sm:text-sm">WhatsApp</span>
          </a>

          <Link
            href={REPAIR_REQUEST_HREF}
            className="btn-outline min-h-[3.25rem] flex-1 flex-col gap-1 rounded-xl px-2 text-xs sm:text-sm"
            aria-current={isRepairPage ? "page" : undefined}
          >
            <RepairIcon className="h-5 w-5 shrink-0" aria-hidden />
            <span className="text-xs font-bold leading-none sm:text-sm">Request Repair</span>
          </Link>
        </div>
      </div>

      {/* Desktop: floating actions */}
      <div
        className="pointer-events-none fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 lg:flex"
        aria-label="Floating actions"
      >
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "pointer-events-auto inline-flex min-h-[3rem] items-center gap-2 rounded-full",
            "border border-gray-200 bg-white px-5 text-base font-semibold text-gray-800 shadow-lg",
            "transition-all hover:-translate-y-0.5 hover:shadow-xl",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          )}
          aria-label={`Message us on WhatsApp at ${CONTACT_INFO.phone}`}
        >
          <WhatsAppIcon className="h-5 w-5 text-[#25A55F]" aria-hidden />
          WhatsApp
        </a>
        <a
          href={PHONE_HREF}
          className={cn(
            "pointer-events-auto inline-flex min-h-[3rem] items-center gap-2 rounded-full",
            "border border-gray-200 bg-white px-5 text-base font-semibold text-brand-700 shadow-lg",
            "transition-all hover:-translate-y-0.5 hover:shadow-xl",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          )}
        >
          <PhoneIcon className="h-5 w-5" aria-hidden />
          {CONTACT_INFO.phone}
        </a>
        <Link
          href={REPAIR_REQUEST_HREF}
          className={cn(
            "pointer-events-auto inline-flex min-h-[3.5rem] items-center gap-2 rounded-full",
            "bg-brand-600 px-7 text-lg font-bold text-white shadow-xl",
            "transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-2xl",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          )}
        >
          <RepairIcon className="h-5 w-5" aria-hidden />
          Request Repair
        </Link>
      </div>
    </>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function RepairIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M9.879 16.121A3 3 0 1012.015 11L11 14H9l.879 2.121z" />
    </svg>
  );
}
