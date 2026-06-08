import Link from "next/link";
import { SectionReveal, StaggerContainer } from "@/components/motion";
import { REVIEWS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ReviewsSectionProps {
  title?: string;
  subtitle?: string;
}

const DISPLAY_REVIEWS = REVIEWS.slice(0, 3);

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-1"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn(
            "h-5 w-5 sm:h-6 sm:w-6",
            i < rating ? "text-amber-500/90" : "text-gray-200"
          )}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection({
  title = "What Our Customers Say",
  subtitle = "Edmonton residents trust us with their favourite frames — see why.",
}: ReviewsSectionProps) {
  return (
    <section className="section section--canvas" id="reviews">
      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Customer Reviews</p>
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="section-subheading">{subtitle}</p>
        </SectionReveal>

        <SectionReveal
          className="mx-auto mt-8 flex max-w-md flex-col items-center justify-center gap-2 rounded-2xl border border-gray-200/80 bg-white px-6 py-4 shadow-soft sm:flex-row sm:gap-6"
          delay={0.06}
        >
          <div className="flex items-center gap-2">
            <StarRating rating={5} />
            <span className="text-2xl font-bold text-gray-900">5.0</span>
          </div>
          <div className="hidden h-8 w-px bg-brand-200 sm:block" aria-hidden />
          <p className="text-base font-medium text-gray-700">
            Based on {DISPLAY_REVIEWS.length} verified Edmonton reviews
          </p>
        </SectionReveal>

        <StaggerContainer className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {DISPLAY_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </StaggerContainer>

        <SectionReveal className="cta-panel mt-16">
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready to fix your glasses?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-100/90 sm:text-lg">
            Join hundreds of happy Edmonton customers. Upload a photo and get
            repair assistance today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact#repair-request"
              className="btn-secondary min-h-[3.25rem] border-white/20 bg-white px-8 text-base text-brand-800 hover:bg-brand-50"
            >
              Request Repair
            </Link>
            <Link
              href="/contact#contact"
              className="inline-flex min-h-[3.25rem] items-center justify-center rounded-xl border-2 border-white/80 px-8 text-base font-bold text-white transition-[transform,background-color,border-color] duration-200 hover:-translate-y-px hover:border-white hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function ReviewCard({
  review,
}: {
  review: (typeof DISPLAY_REVIEWS)[number];
}) {
  return (
    <blockquote
      className={cn(
        "card-interactive surface-card-muted flex h-full flex-col p-6 sm:p-8"
      )}
    >
      <QuoteIcon className="h-8 w-8 text-brand-200" aria-hidden />

      <StarRating rating={review.rating} />

      <p className="mt-4 flex-1 text-base leading-relaxed text-gray-700 sm:text-lg">
        &ldquo;{review.text}&rdquo;
      </p>

      <footer className="mt-6 flex items-center gap-3 border-t border-gray-200 pt-5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white"
          aria-hidden
        >
          {review.author.charAt(0)}
        </div>
        <div>
          <cite className="not-italic text-base font-bold text-gray-900 sm:text-lg">
            {review.author}
          </cite>
          {review.date && (
            <p className="text-sm text-gray-500">Edmonton · {review.date}</p>
          )}
        </div>
      </footer>
    </blockquote>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.016 3.016 0 01-3.016 3.016c-1.518 0-2.74-1.147-2.974-2.63zm11.834 0C15.387 16.227 14.834 15 14.834 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.016 3.016 0 01-3.016 3.016c-1.518 0-2.74-1.147-2.974-2.63z" />
    </svg>
  );
}
