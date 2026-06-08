import { Skeleton, SkeletonText } from "@/components/loading/Skeleton";

function SectionHeaderSkeleton() {
  return (
    <div className="mx-auto max-w-2xl text-center" aria-hidden>
      <Skeleton className="mx-auto h-4 w-28" />
      <Skeleton className="mx-auto mt-4 h-9 w-full max-w-md" />
      <Skeleton className="mx-auto mt-4 h-5 w-full max-w-lg" />
    </div>
  );
}

export function GallerySectionSkeleton() {
  return (
    <section
      className="section section--muted"
      id="gallery"
      aria-busy="true"
      aria-label="Loading gallery"
    >
      <div className="section-container">
        <SectionHeaderSkeleton />
        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:gap-10">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              aria-hidden
            >
              <div className="border-b border-gray-100 px-6 py-5">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="mt-3 h-4 w-full" />
              </div>
              <div className="grid grid-cols-2">
                <Skeleton className="aspect-[4/3] rounded-none" />
                <Skeleton className="aspect-[4/3] rounded-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSectionSkeleton() {
  return (
    <section
      className="section section--canvas"
      id="reviews"
      aria-busy="true"
      aria-label="Loading reviews"
    >
      <div className="section-container">
        <SectionHeaderSkeleton />
        <Skeleton className="mx-auto mt-8 h-16 w-full max-w-md rounded-2xl" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8"
              aria-hidden
            >
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="mt-4 h-5 w-24" />
              <SkeletonText className="mt-4" lines={4} />
              <div className="mt-6 flex items-center gap-3 border-t border-gray-200 pt-5">
                <Skeleton className="h-11 w-11 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSectionSkeleton() {
  return (
    <section
      className="section section--muted"
      id="faq"
      aria-busy="true"
      aria-label="Loading FAQ"
    >
      <div className="section-container">
        <SectionHeaderSkeleton />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-gray-200 border-y border-gray-200">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="py-5" aria-hidden>
              <Skeleton className="h-5 w-full max-w-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GenericSectionSkeleton() {
  return (
    <section className="py-20 sm:py-24" aria-busy="true" aria-label="Loading section">
      <div className="section-container">
        <SectionHeaderSkeleton />
        <Skeleton className="mx-auto mt-12 h-48 w-full max-w-4xl rounded-2xl" />
      </div>
    </section>
  );
}
