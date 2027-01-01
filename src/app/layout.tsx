import type { Metadata, Viewport } from "next";
import { Kantumruy_Pro } from "next/font/google";
import { fullName, shop } from "@/data/shop";
import "./globals.css";

// One family that covers both Khmer and Latin.
const kantumruy = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
});

const title = `Nary Porridge: Porridge in Phnom Penh near Sorya Mall | ${shop.name}`;
const description = `Good food in Phnom Penh, 24 hours a day. Cambodian rice porridge with braised pork, dried fish and salted eggs, behind Sorya Mall. ${fullName}`;

export const metadata: Metadata = {
  metadataBase: new URL(shop.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Nary Porridge", title, description, locale: "km_KH", alternateLocale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#1f6446" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="km" className={`${kantumruy.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
