import type { Metadata } from "next";
import { Inter, Alumni_Sans, Space_Grotesk } from "next/font/google";
import "../styles/globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const alumniSans = Alumni_Sans({
  subsets: ["latin"],
  variable: "--font-alumni",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-special",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apatite Events",
  description: "Premier event planning and management",
  icons: {
    icon: '/logo4-01-01.svg',
  },
};

import SmoothScroll from "@/components/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${alumniSans.variable} ${spaceGrotesk.variable} font-sans antialiased min-h-screen flex flex-col bg-brand-emerald text-neutralLight overflow-x-hidden`}
      >
        <SmoothScroll>
          <header className="fixed top-0 left-0 w-full z-[1300]">
            <AnnouncementBar />
            <Navbar />
          </header>
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
