import React from "react";

interface BrandBadgeProps {
  label: string;
}

export function BrandBadge({ label }: BrandBadgeProps) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-brand-peach/20 text-brand-orange border border-brand-peach/40">
      {label}
    </span>
  );
}
