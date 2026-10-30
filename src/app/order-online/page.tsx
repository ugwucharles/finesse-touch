import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMenuCatalog } from "@/lib/square-catalog";
import { MenuPageView } from "@/components/menu/MenuPageView";

export const revalidate = 3600; // ISR 1 hour

export const metadata: Metadata = {
  title: "Order Online (Pickup) | Finesse Touch Catering | Dallas, TX",
  description: `Order authentic Nigerian food online from Finesse Touch Catering for pickup at ${siteConfig.location}. Fresh jollof, tender proteins, traditional native soups, and sides.`,
};

export default async function OrderOnlinePage() {
  const catalogState = await getMenuCatalog();

  const items = catalogState.status === "ok" ? catalogState.data.items : [];
  const categories = catalogState.status === "ok" ? catalogState.data.categories : [];

  return <MenuPageView initialItems={items} initialCategories={categories} />;
}
