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
  metadataBase: new URL("https://citrusleads.com"),
  title: "Citrus Leads | Exclusive HVAC Leads in Orlando & Central Florida",
  description:
    "Exclusive homeowner AC repair, maintenance, and replacement leads for independent HVAC companies in Orlando and Central Florida. Month-to-month. Never shared.",
  openGraph: {
    title: "Citrus Leads",
    images: [
      {
        url: "/og.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
