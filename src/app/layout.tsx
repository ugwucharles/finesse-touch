import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { CartModal } from "@/components/cart/CartModal";
import { FoodDetailProvider } from "@/context/FoodDetailContext";
import { FoodDetailModal } from "@/components/food/FoodDetailModal";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#FDFBF7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://finessetouchcatering.com"),
  title: {
    default: `${siteConfig.name} | Dallas, TX | Authentic Nigerian Cuisine & Catering`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Nigerian restaurant Dallas",
    "Nigerian catering Dallas Texas",
    "Finesse Touch Catering",
    "Authentic Nigerian food Dallas",
    "Dallas African food pickup",
    "West African catering DFW",
    "Party Jollof Rice Dallas",
    "Egusi soup Dallas",
  ],
  authors: [{ name: siteConfig.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | Dallas, TX | Authentic Nigerian Cuisine`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-jollof.jpg",
        width: 1200,
        height: 630,
        alt: "Finesse Touch Catering - Authentic Nigerian Cuisine Dallas TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Dallas, TX`,
    description: siteConfig.description,
    images: ["/images/hero-jollof.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen antialiased flex flex-col bg-[#FDFBF7] text-stone-900 font-sans selection:bg-brand-peach/30 selection:text-brand-brown">
        <StructuredData />
        <CartProvider>
          <FoodDetailProvider>
            <Header />
            <div className="flex-1 flex flex-col">
              <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
                {children}
              </main>
              <Footer />
            </div>
            <CartModal />
            <FoodDetailModal />
          </FoodDetailProvider>
        </CartProvider>
      </body>
    </html>
  );
}
