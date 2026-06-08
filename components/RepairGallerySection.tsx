"use client";

import ImageWithPlaceholder from "@/components/loading/ImageWithPlaceholder";
import { m, useReducedMotion } from "framer-motion";
import { SectionReveal } from "@/components/motion";
import { GALLERY_ITEMS } from "@/lib/constants";
import {
  buildViewport,
  GALLERY_CARD_STAGGER,
  galleryCardHoverTransition,
  galleryCardVariants,
  galleryCompareAfterRevealVariants,
  galleryCompareBeforeRevealVariants,
  galleryDividerRevealVariants,
  galleryImageHoverTransition,
} from "@/lib/motion/config";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types";
import type { MotionVariants } from "@/lib/motion/types";

interface RepairGallerySectionProps {
  title?: string;
  subtitle?: string;
}

export default function RepairGallerySection({
  title = "Before & After Repairs",
  subtitle = "See the difference our Edmonton repair specialists make — from damaged to like-new.",
}: RepairGallerySectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section section--muted" id="gallery">
      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Repair Gallery</p>
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="section-subheading">{subtitle}</p>
        </SectionReveal>

        {shouldReduceMotion ? (
          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:gap-10">
            {GALLERY_ITEMS.map((item) => (
              <GalleryCard key={item.id} item={item} animated={false} />
            ))}
          </div>
        ) : (
          <m.div
            className="mt-14 grid gap-8 md:grid-cols-2 xl:gap-10"
            initial="hidden"
            whileInView="show"
            viewport={buildViewport(true, 0.1)}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: GALLERY_CARD_STAGGER,
                  delayChildren: 0.04,
                },
              },
            }}
          >
            {GALLERY_ITEMS.map((item) => (
              <GalleryCard key={item.id} item={item} animated />
            ))}
          </m.div>
        )}
      </div>
    </section>
  );
}

function GalleryCard({
  item,
  animated,
}: {
  item: GalleryItem;
  animated: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const isAnimated = animated && !shouldReduceMotion;

  const header = (
    <div className="border-b border-gray-100 px-6 py-5">
      <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
      <p className="mt-2 text-base text-gray-600">{item.description}</p>
    </div>
  );

  const compareGrid = (
    <div className="relative grid grid-cols-2 gap-0">
      <CompareImage
        src={item.beforeImage}
        alt={item.beforeAlt}
        label="Before"
        caption="Damage documented"
        variant="before"
        revealVariants={galleryCompareBeforeRevealVariants}
        animated={isAnimated}
      />
      <CompareImage
        src={item.afterImage}
        alt={item.afterAlt}
        label="After"
        caption="Repair complete"
        variant="after"
        revealVariants={galleryCompareAfterRevealVariants}
        animated={isAnimated}
      />

      {isAnimated && (
        <m.div
          className="pointer-events-none absolute inset-y-4 left-1/2 z-10 w-px origin-top -translate-x-1/2 bg-brand-300"
          variants={galleryDividerRevealVariants}
          aria-hidden
        />
      )}
    </div>
  );

  if (!isAnimated) {
    return (
      <article className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-soft">
        {header}
        {compareGrid}
      </article>
    );
  }

  return (
    <m.article
      variants={galleryCardVariants}
      whileHover={{
        y: -3,
        borderColor: "rgba(0, 112, 196, 0.22)",
        boxShadow:
          "0 14px 32px -12px rgba(0, 112, 196, 0.14), 0 4px 12px -4px rgba(0, 0, 0, 0.08)",
      }}
      transition={galleryCardHoverTransition}
      className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-soft"
    >
      {header}
      {compareGrid}
    </m.article>
  );
}

function CompareImage({
  src,
  alt,
  label,
  caption,
  variant,
  animated = false,
  revealVariants,
}: {
  src: string;
  alt: string;
  label: string;
  caption: string;
  variant: "before" | "after";
  animated?: boolean;
  revealVariants?: MotionVariants;
}) {
  const isBefore = variant === "before";

  const figureClassName = cn(
    "group/compare relative aspect-[4/3] overflow-hidden bg-gray-100",
    isBefore ? "border-r border-gray-100" : ""
  );

  const imageLayer = (
    <m.div
      className="absolute inset-0"
      whileHover={animated ? { scale: 1.045 } : undefined}
      whileTap={animated ? { scale: 1.02 } : undefined}
      transition={galleryImageHoverTransition}
    >
      <ImageWithPlaceholder
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover"
        containerClassName="absolute inset-0 h-full w-full"
      />
    </m.div>
  );

  const overlays = (
    <>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          isBefore
            ? "bg-gray-900/8 group-hover/compare:bg-gray-900/4"
            : "bg-brand-950/8 group-hover/compare:bg-brand-950/3"
        )}
        aria-hidden
      />

      <figcaption
        className={cn(
          "absolute left-3 top-3 z-20 rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide shadow-sm",
          isBefore ? "bg-red-600 text-white" : "bg-brand-600 text-white"
        )}
      >
        {label}
      </figcaption>

      <p
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/65 via-black/30 to-transparent",
          "px-3 pb-3 pt-8 text-xs font-medium text-white/95 sm:text-sm",
          "opacity-90 transition-opacity duration-500 group-hover/compare:opacity-100"
        )}
      >
        {caption}
      </p>
    </>
  );

  if (!animated || !revealVariants) {
    return (
      <figure className={figureClassName}>
        <ImageWithPlaceholder
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          containerClassName="absolute inset-0"
        />
        {overlays}
      </figure>
    );
  }

  return (
    <m.figure className={figureClassName} variants={revealVariants}>
      {imageLayer}
      {overlays}
    </m.figure>
  );
}
