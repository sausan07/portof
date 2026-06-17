import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sausan Aqiilah | Programmer Student & Creative Developer",
  description:
    "Portfolio of Sausan Aqiilah - a creative developer, student leader, and passionate programmer from Purbalingga, Indonesia. Building meaningful digital experiences through technology, creativity, and leadership.",
  keywords: [
    "Sausan Aqiilah",
    "portfolio",
    "developer",
    "programmer",
    "IDN Polytechnic",
    "BEM President",
    "creative developer",
  ],
  authors: [{ name: "Sausan Aqiilah" }],
  openGraph: {
    title: "Sausan Aqiilah | Programmer Student & Creative Developer",
    description:
      "Building meaningful digital experiences through technology, creativity, and leadership.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sausan Aqiilah | Programmer Student & Creative Developer",
    description:
      "Building meaningful digital experiences through technology, creativity, and leadership.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased min-h-full">{children}</body>
    </html>
  );
}
