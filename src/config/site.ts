export const siteConfig = {
  name: "Finesse Touch Catering",
  tagline: "Welcome Home. We Saved You a Plate.",
  brandSubtagline: "A taste of adventure.",
  description:
    "Authentic Nigerian cuisine and premier catering in Dallas, Texas. Experience unforgettable culinary heritage, warm hospitality, and savory tradition at 1499 Regal Row suite #107.",
  location: "1499 Regal Row suite #107, Dallas, TX 75247",
  address: {
    street: "1499 Regal Row suite #107",
    city: "Dallas",
    state: "TX",
    zip: "75247",
    country: "USA",
  },
  phone: "+1-469-733-7701",
  phoneDisplay: "(469) 733-7701",
  email: "Finessetouch2018@gmail.com",
  mapUrl: "https://maps.google.com/?q=1499+Regal+Row+suite+%23107,+Dallas,+TX+75247",
  brandColors: {
    burntOrange: "#CC4E00",
    softPeach: "#F9C7B0",
    deepBrown: "#75371F",
    black: "#000000",
  },
  links: {
    home: "/",
    menu: "/menu",
    orderOnline: "/menu",
    cart: "/cart",
    checkout: "/checkout",
    catering: "/catering",
    about: "/about",
    contact: "/contact",
  },
} as const;

export type SiteConfig = typeof siteConfig;
