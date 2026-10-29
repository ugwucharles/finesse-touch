export const siteConfig = {
  name: "Finesse Touch Catering",
  description:
    "Premium Nigerian restaurant and catering service based in Dallas, Texas. Authentic flavors, warm hospitality, and unforgettable culinary experiences.",
  location: "Dallas, Texas, USA",
  brandColors: {
    burntOrange: "#CC4E00",
    softPeach: "#F9C7B0",
    deepBrown: "#75371F",
    black: "#000000",
  },
  links: {
    orderOnline: "/order",
    catering: "/catering",
    about: "/about",
    contact: "/contact",
  },
} as const;

export type SiteConfig = typeof siteConfig;
