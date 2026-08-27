import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REEVA FOODS | Premium 3D Frozen Food Experience",
  description: "Explore REEVA FOODS' premium range of frozen Green Peas, Sweet Corn, Mix Vegetables, and French Fries 6mm. Freshness You Can Trust with Free Home Delivery (9326703551).",
  keywords: ["REEVA FOODS", "Frozen Foods", "Green Peas", "Sweet Corn", "Mix Vegetables", "French Fries 6mm", "Free Home Delivery"],
  openGraph: {
    title: "REEVA FOODS | Freshness You Can Trust",
    description: "Premium Frozen Foods, Made for Every Meal. Call 9326703551 for Free Home Delivery.",
    images: ["/reeva-logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#041f17] text-slate-100 antialiased selection:bg-amber-400 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
