import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMenuCatalog } from "@/lib/square-catalog";
import { MenuPageView } from "@/components/menu/MenuPageView";

export const revalidate = 3600; // ISR 1 hour

export const metadata: Metadata = {
  title: "Order Online (Pickup) | Finesse Touch Catering | Dallas, TX",
  description: `Order authentic Nigerian food online from Finesse Touch Catering for pickup at ${siteConfig.location}. Fresh jollof, tender proteins, traditional native soups, and sides.`,
  alternates: {
    canonical: "/menu", // Consolidate duplicate menu routes to canonical /menu
  },
  openGraph: {
    title: "Order Online for Storefront Pickup | Finesse Touch Catering",
    description: `Order authentic Nigerian dishes for pickup at ${siteConfig.location}.`,
    url: "/order-online",
    type: "website",
    images: ["/images/hero-jollof.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Order Online | Finesse Touch Catering Dallas",
    description: "Authentic Nigerian dining in Dallas, TX. Order online for storefront pickup.",
    images: ["/images/hero-jollof.jpg"],
  },
};

export default async function OrderOnlinePage() {
  const catalogState = await getMenuCatalog();

  const items = catalogState.status === "ok" ? catalogState.data.items : [];
  const categories = catalogState.status === "ok" ? catalogState.data.categories : [];

  return <MenuPageView initialItems={items} initialCategories={categories} />;
}
