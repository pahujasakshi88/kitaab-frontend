"use client";

import { useState, type ImgHTMLAttributes, type ReactNode } from "react";
/**
 * Normal <img> jaisa hi, lekin:
 * - lazy loading + async decoding by default
 * - image load na ho (404 / Render so raha ho) to broken icon ki jagah placeholder
 * Sirf yahin eslint warning band hai, baaki app mein <img> ki zarurat nahi.
 */
export default function SmartImg({
  src,
  alt = "",
  className,
  onError,
  fallback,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { fallback?: ReactNode }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className ?? ""} bg-[color:var(--c-f3eadc)]`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      loading="lazy"
      decoding="async"
      {...rest}
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        setFailedSrc(typeof src === "string" ? src : null);
        onError?.(e);
      }}
    />
  );
}
