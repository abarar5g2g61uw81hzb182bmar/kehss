import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kendrapara Evening Higher Secondary School | KEHSS",
  description:
    "Official website of Kendrapara Evening Higher Secondary School, Kendrapara, Odisha. Offering Class 11 & 12 education with Science (PCM + IT) and Arts streams.",
  keywords: [
    "Kendrapara Evening Higher Secondary School",
    "KEHSS",
    "Kendrapara",
    "Odisha",
    "CHSE",
    "PCM",
    "Higher Secondary",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}