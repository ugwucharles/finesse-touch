import React from "react";
import { cn } from "@/lib/utils";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
}

export function Divider({ label, className, ...props }: DividerProps) {
  if (!label) {
    return <hr className={cn("border-t border-border-subtle my-6", className)} {...props} />;
  }

  return (
    <div className={cn("relative flex items-center py-4", className)} {...props}>
      <div className="flex-grow border-t border-border-subtle" />
      <span className="flex-shrink mx-4 text-xs font-serif italic text-stone-500 uppercase tracking-widest">
        {label}
      </span>
      <div className="flex-grow border-t border-border-subtle" />
    </div>
  );
}
