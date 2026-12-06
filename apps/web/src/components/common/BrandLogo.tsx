"use client";

import Image from "next/image";

export type BrandLogoVariant = "header" | "auth" | "sidebar" | "sheet" | "account";

export function BrandLogo({
  variant = "header",
  className = "",
  priority = false,
}: {
  variant?: BrandLogoVariant;
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`vx-logo-badge vx-logo-${variant} ${className}`.trim()}>
      <Image
        src="/vastux-logo.png"
        alt="VASTUX"
        width={1024}
        height={341}
        className="vx-logo-img"
        priority={priority}
      />
    </span>
  );
}
