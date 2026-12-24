
import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import SmoothScroll from "@/components/sections/SmoothScroll";
import WhatsAppFloat from "@/ui/WhatsAppFloat/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Brand Loop | Modern Digital Marketing Agency",
  description:
    "Brand Loop is a premium digital marketing agency crafting hyper-growth strategies, high-conversion websites, and stunning brand experiences for forward-thinking companies.",
  keywords: [
    "Digital Marketing Agency",
    "Growth Marketing",
    "Brand Strategy",
    "Web Design & Development",
    "SEO Optimization",
    "Conversion Rate Optimization",
    "Performance Marketing",
  ],
  authors: [{ name: "Brand Loop", url: "https://clientdomain.com" }],
  creator: "Brand Loop Creative Team",
  publisher: "Brand Loop Agency",
  metadataBase: new URL("https://clientdomain.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Brand Loop | Modern Digital Marketing Agency",
    description:
      "Brand Loop is a premium digital marketing agency crafting hyper-growth strategies, high-conversion websites, and stunning brand experiences.",
    url: "https://clientdomain.com",
    siteName: "Brand Loop",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Brand Loop Digital Marketing Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Loop | Modern Digital Marketing Agency",
    description:
      "Brand Loop crafts hyper-growth strategies and stunning brand experiences.",
    images: ["/og-image.jpg"],
    creator: "@bandloop",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#030303] text-[#f4f4f5] selection:bg-indigo-500/30 selection:text-white">
        <SmoothScroll />
        {children}
        <WhatsAppFloat/>
      </body>
    </html>
  );
}
