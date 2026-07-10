import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CrestWave Energy — Solar & Energy Solutions Victoria",
  description:
    "Switch to solar and stay powered. CrestWave Energy provides premium solar panels, battery storage, and energy-efficient air conditioning across Victoria. Save money and the planet.",
  keywords:
    "solar panels, solar energy, battery storage, air conditioning, energy efficient, Victoria, Melbourne, CrestWave Energy, renewable energy",
  openGraph: {
    title: "CrestWave Energy — Solar & Energy Solutions Victoria",
    description:
      "Switch to solar and stay powered. Premium solar panels, battery storage, and energy-efficient air conditioning across Victoria.",
    type: "website",
    locale: "en_AU",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08121E] text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
