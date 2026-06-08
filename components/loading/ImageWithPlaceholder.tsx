"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Skeleton } from "@/components/loading/Skeleton";
import { cn } from "@/lib/utils";

type ImageWithPlaceholderProps = ImageProps & {
  containerClassName?: string;
};

export default function ImageWithPlaceholder({
  className,
  containerClassName,
  onLoad,
  alt,
  ...props
}: ImageWithPlaceholderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gray-100",
        containerClassName
      )}
    >
      {!isLoaded && (
        <Skeleton className="absolute inset-0 rounded-none" aria-hidden />
      )}
      <Image
        {...props}
        alt={alt}
        className={cn(
          className,
          "transition-opacity duration-500 ease-out",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        onLoad={(event) => {
          setIsLoaded(true);
          onLoad?.(event);
        }}
      />
    </div>
  );
}
