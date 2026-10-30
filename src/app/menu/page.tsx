import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMenuCatalog } from "@/lib/square-catalog";
import { MenuPageView } from "@/components/menu/MenuPageView";

export const revalidate = 3600; // ISR 1 hour

export const metadata: Metadata = {
  title: "Full Menu and Takeout | Finesse Touch Catering | Dallas, TX",
  description: `Browse our full menu of authentic Nigerian cuisine ready for takeout and storefront pickup at ${siteConfig.location}. Signature Jollof rice, egusi, pepper soup, suya, and chef specials.`,
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: "Full Menu & Storefront Pickup | Finesse Touch Catering Dallas",
    description: `Authentic Nigerian cuisine available for pickup at ${siteConfig.location}. Party Jollof, native soups, and grilled specialties.`,
    url: "/menu",
    type: "website",
    images: [
      {
        url: "/images/hero-jollof.jpg",
        width: 1200,
        height: 630,
        alt: "Finesse Touch Catering Menu Dallas TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Menu & Takeout | Finesse Touch Catering",
    description: "Authentic Nigerian dining in Dallas, TX. Order online for storefront pickup.",
    images: ["/images/hero-jollof.jpg"],
  },
};

export default async function MenuPage() {
  const catalogState = await getMenuCatalog();

  const items = catalogState.status === "ok" ? catalogState.data.items : [];
  const categories = catalogState.status === "ok" ? catalogState.data.categories : [];

  return <MenuPageView initialItems={items} initialCategories={categories} />;
}
