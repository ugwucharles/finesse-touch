import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CateringPageView } from "@/components/catering/CateringPageView";

export const metadata: Metadata = {
  title: "Catering Services | Finesse Touch Catering | Dallas, TX",
  description:
    "Elevate your celebrations with premier Nigerian catering by Finesse Touch Catering in Dallas, Texas. Bespoke culinary packages for weddings, corporate events, and private gatherings.",
  alternates: {
    canonical: "/catering",
  },
  openGraph: {
    title: "Nigerian Catering Services in Dallas | Finesse Touch Catering",
    description:
      "Full service catering, party pans, and live chef stations for weddings, celebrations, and corporate galas across Dallas Fort Worth.",
    url: "/catering",
    type: "website",
    images: [
      {
        url: "/images/meals/party-jollof-rice.jpg",
        width: 1200,
        height: 630,
        alt: "Celebration catering feast by Finesse Touch Catering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Catering Services | Finesse Touch Catering",
    description: "Premier Nigerian catering for weddings and events in Dallas Fort Worth.",
    images: ["/images/meals/party-jollof-rice.jpg"],
  },
};

export default function CateringPage() {
  return <CateringPageView />;
}
