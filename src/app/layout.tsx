import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bharath Pharmacy - Your Trusted Healthcare Partner",
  description: "Your trusted healthcare partner providing quality medicines and professional pharmaceutical services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Loading Screen */}
        <div id="loading-screen">
          <div className="loader">
            <div className="pharmacy-cross">
              <div className="cross-horizontal"></div>
              <div className="cross-vertical"></div>
            </div>
            <p>Loading Bharath Pharmacy...</p>
          </div>
        </div>

        <Loading />

        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />

        {/* Back to Top Button */}
        <button id="backToTop" className="back-to-top">
          <i className="fas fa-chevron-up"></i>
        </button>

        {/* <script src="/script.js" defer></script> */}
      </body>
    </html>
  );
}
