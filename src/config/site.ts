export const siteConfig = {
  name: "Finesse Touch Catering",
  tagline: "Welcome Home. We Saved You a Plate.",
  description:
    "Authentic Nigerian cuisine and premier catering in Dallas, Texas. Experience unforgettable culinary heritage, warm hospitality, and savory tradition.",
  location: "Dallas, Texas, USA",
  phone: "+1-469-733-7701",
  phoneDisplay: "(469) 733-7701",
  email: "finessetouch2018@gmail.com",
  brandColors: {
    burntOrange: "#CC4E00",
    softPeach: "#F9C7B0",
    deepBrown: "#75371F",
    black: "#000000",
  },
  links: {
    home: "/",
    orderOnline: "/order-online",
    catering: "/catering",
    about: "/about",
    contact: "/contact",
  },
} as const;

export type SiteConfig = typeof siteConfig;
