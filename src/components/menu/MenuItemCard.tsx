"use client";

import React from "react";
import { QuickMenuCard } from "@/components/home/QuickMenuCard";
import type { NormalizedMenuItem } from "@/types";

interface MenuItemCardProps {
  item: NormalizedMenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return <QuickMenuCard item={item} fullWidth />;
}
