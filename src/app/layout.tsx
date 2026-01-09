import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BlingIce | Premium B2B Gold Trading - Dubai & Hong Kong to USA",
  description: "BlingIce is a premium B2B gold trading company specializing in sourcing high-quality gold from Dubai and Hong Kong markets for distribution to B2B gold buyers, jewelry creators, and wholesale purchasers in the United States.",
  keywords: "B2B gold supplier USA, wholesale gold trading, Dubai gold wholesale, Hong Kong gold import, bulk gold purchase, gold for jewelers, wholesale bullion supplier",
  openGraph: {
    title: "BlingIce | Premium B2B Gold Trading",
    description: "Premium B2B gold trading from Dubai & Hong Kong to USA",
    url: "https://blingice.shop",
    siteName: "BlingIce",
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
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
