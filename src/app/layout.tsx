import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VORTEX | Modern Digital Marketing Agency",
  description: "VORTEX is a premium digital marketing agency crafting hyper-growth strategies, high-conversion websites, and stunning brand experiences for forward-thinking companies.",
  keywords: [
    "Digital Marketing Agency",
    "Growth Marketing",
    "Brand Strategy",
    "Web Design & Development",
    "SEO Optimization",
    "Conversion Rate Optimization",
    "Performance Marketing",
  ],
  authors: [{ name: "Vortex Agency", url: "https://vortex-agency.com" }],
  creator: "Vortex Creative Team",
  publisher: "Vortex Agency",
  metadataBase: new URL("https://vortex-agency.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VORTEX | Modern Digital Marketing Agency",
    description: "VORTEX is a premium digital marketing agency crafting hyper-growth strategies, high-conversion websites, and stunning brand experiences.",
    url: "https://vortex-agency.com",
    siteName: "VORTEX Agency",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vortex Digital Marketing Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VORTEX | Modern Digital Marketing Agency",
    description: "VORTEX crafts hyper-growth strategies and stunning brand experiences.",
    images: ["/og-image.jpg"],
    creator: "@vortex_agency",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="antialiased bg-[#030303] text-[#f4f4f5] selection:bg-indigo-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

