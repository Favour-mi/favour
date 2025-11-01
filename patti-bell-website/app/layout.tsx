import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Patti Bell - Empowering Women Through Farming",
  description: "Patti Bell is dedicated to empowering women through farming, cattle grazing, poultry, and piggery in Buwalura-Kiwawu Mityana Road, Uganda.",
  keywords: ["farming", "women empowerment", "Uganda", "cattle", "poultry", "piggery", "agriculture"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
