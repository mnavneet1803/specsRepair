import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import ConversionBar from "@/components/ConversionBar";
import Footer from "@/components/Footer";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { MotionProvider } from "@/components/motion";
import Navbar from "@/components/Navbar";
import SkipLink from "@/components/SkipLink";
import TrustBadgeBar from "@/components/TrustBadgeBar";
import { rootMetadata } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body
        className={`${geistSans.variable} font-sans pb-[calc(6rem+env(safe-area-inset-bottom,0px))] lg:pb-0`}
      >
        <SkipLink />
        <LocalBusinessSchema />
        <Navbar />
        <TrustBadgeBar />
        <main id="main-content" tabIndex={-1}>
          <MotionProvider>{children}</MotionProvider>
        </main>
        <Footer />
        <ConversionBar />
      </body>
    </html>
  );
}
