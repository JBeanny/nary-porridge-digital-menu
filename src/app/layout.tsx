import type { Metadata, Viewport } from "next";
import { Kantumruy_Pro } from "next/font/google";
import { fullName } from "@/data/shop";
import "./globals.css";

// One family that covers both Khmer and Latin.
const kantumruy = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
});

export const metadata: Metadata = {
  title: `${fullName} | Nary Porridge`,
  description: "ម៉ឺនុយ / Menu. Nary Porridge, behind Soriya Market. Open 24 hours.",
};

export const viewport: Viewport = { themeColor: "#1f6446" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="km" className={`${kantumruy.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
