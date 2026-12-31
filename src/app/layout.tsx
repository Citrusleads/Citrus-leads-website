import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Roboto, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const inter = Roboto({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakarta = Barlow_Condensed({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Citrus Leads | Exclusive HVAC Leads in Orlando & Central Florida",
  description:
    "Exclusive homeowner AC repair, maintenance, and replacement leads for independent HVAC companies in Orlando and Central Florida. Month-to-month. Never shared.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}>
      <head>
        <meta property="og:title" content="Citrus Leads" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="min-h-full">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
