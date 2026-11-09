import React from "react";
import { cn } from "@/lib/utils";

export interface ProductCardFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  imageSlot?: React.ReactNode;
  badgeSlot?: React.ReactNode;
  title: string;
  description?: string;
  priceSlot: React.ReactNode;
  actionSlot?: React.ReactNode;
  isAvailable?: boolean;
}

export function ProductCardFrame({
  imageSlot,
  badgeSlot,
  title,
  description,
  priceSlot,
  actionSlot,
  isAvailable = true,
  className,
  ...props
}: ProductCardFrameProps) {
  return (
    <div
      className={cn(
        "group flex flex-col justify-between overflow-hidden rounded-md border border-border bg-surface shadow-subtle transition-all duration-smooth hover:border-brand-peach hover:shadow-warm",
        !isAvailable && "opacity-60",
        className
      )}
      {...props}
    >
      <div>
        {/* Image Frame Slot (Square 1:1 view) */}
        <div className="relative aspect-square w-full overflow-hidden bg-surface-muted">
          {imageSlot ? (
            imageSlot
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-wider text-stone-400">
              Food Photography
            </div>
          )}
          {badgeSlot && (
            <div className="absolute top-2.5 left-2.5 z-10">
              {badgeSlot}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5">
          <h3 className="font-serif text-lg font-bold tracking-tight text-stone-900 group-hover:text-brand-brown transition-colors">
            {title}
          </h3>
          {description && (
            <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Footer Area: Price & Action */}
      <div className="border-t border-border-subtle p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-3 bg-surface/50">
        <div>{priceSlot}</div>
        {actionSlot && <div>{actionSlot}</div>}
      </div>
    </div>
  );
}
