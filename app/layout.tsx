import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jonah Vasquez | NYC Real Estate Advisor",
  description:
    "Get a free AI-powered home valuation for your NYC property. Maximize your sale price with expert guidance from Jonah Vasquez.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
