"use client";

import React from "react";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

interface CartButtonProps {
  className?: string;
}

export function CartButton({ className }: CartButtonProps) {
  const { itemCount, openDrawer } = useCart();

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label={`Shopping cart with ${itemCount} items`}
      className={cn(
        "relative inline-flex items-center justify-center p-2.5 rounded-full text-stone-700 hover:text-brand-orange hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
        className
      )}
    >
      {/* Shopping Bag Icon */}
      <svg
        className="w-6 h-6 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.75"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>

      {/* Badge Count */}
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 min-w-5 px-1 rounded-full bg-white text-brand-orange border border-brand-orange/30 text-[11px] font-bold shadow-subtle animate-in fade-in zoom-in duration-200">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </button>
  );
}
