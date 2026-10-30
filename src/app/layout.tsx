import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { CartModal } from "@/components/cart/CartModal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://finessetouchcatering.com"),
  title: {
    default: `${siteConfig.name} | Dallas, TX | Authentic Nigerian Cuisine`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Nigerian restaurant Dallas",
    "Nigerian catering Dallas Texas",
    "Finesse Touch Catering",
    "Authentic Nigerian food",
    "Dallas African food pickup",
    "West African catering DFW",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | Dallas, TX`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased flex flex-col bg-bg text-stone-900 font-sans selection:bg-brand-peach/30 selection:text-brand-brown">
        <CartProvider>
          <Header />
          <div className="pt-20 flex-1 flex flex-col">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartModal />
        </CartProvider>
      </body>
    </html>
  );
}
