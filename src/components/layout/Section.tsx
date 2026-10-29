import React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  containerSize?: "default" | "narrow" | "wide" | "full";
  spacing?: "none" | "sm" | "md" | "lg";
  eyebrow?: string;
  title?: string;
  description?: string;
  centered?: boolean;
}

export function Section({
  as: Component = "section",
  containerSize = "default",
  spacing = "md",
  eyebrow,
  title,
  description,
  centered = false,
  className,
  children,
  ...props
}: SectionProps) {
  const spacingClasses = {
    none: "py-0",
    sm: "py-8 sm:py-12",
    md: "py-12 sm:py-16 lg:py-20",
    lg: "py-16 sm:py-24 lg:py-32",
  };

  const hasHeader = eyebrow || title || description;

  return (
    <Component className={cn(spacingClasses[spacing], className)} {...props}>
      <Container size={containerSize}>
        {hasHeader && (
          <div className={cn("mb-10 lg:mb-14", centered && "text-center mx-auto max-w-2xl")}>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange mb-2">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-stone-900 mb-3">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </Component>
  );
}
