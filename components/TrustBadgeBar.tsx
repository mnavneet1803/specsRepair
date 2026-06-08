import { TRUST_BADGES } from "@/lib/constants";

export default function TrustBadgeBar() {
  return (
    <div
      className="border-b border-gray-200/70 bg-white/90"
      aria-label="Why customers trust us"
    >
      <div className="section-container py-3 sm:py-3.5">
        <ul className="flex gap-2.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-3 lg:justify-center [&::-webkit-scrollbar]:hidden">
          {TRUST_BADGES.map((badge) => (
            <li key={badge.id} className="shrink-0">
              <span className="trust-pill whitespace-nowrap">
                <CheckIcon className="h-4 w-4 shrink-0 text-brand-700" />
                {badge.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12.75l6 6 9-13.5"
      />
    </svg>
  );
}
