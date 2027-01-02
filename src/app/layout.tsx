
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import { Montserrat } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://heisenbergcarrentals.com"),

  title: {
    default: "Car Rental Angeles City & Pampanga | Heisenberg",
    template: "%s | Heisenberg Car Rentals",
  },

  description:
    "Heisenberg Car Rentals offers private car rental and transportation services in Angeles City, Pampanga, Clark Airport, Manila and destinations across Luzon.",

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://heisenbergcarrentals.com",
    siteName: "HEISENBERG CAR RENTALS",
    title: "Car Rental Angeles City & Pampanga | Heisenberg",
    description:
      "Book private car rental with driver in Angeles City and Pampanga. Enjoy reliable Clark Airport transfers, NAIA pickups, Manila trips, and transportation across Luzon.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HEISENBERG CAR RENTALS - Private Transportation and Transfer Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Car Rental Angeles City & Pampanga | Heisenberg",
    description:
      "Private car rental with driver, airport transfers, and comfortable transportation from Pampanga to Manila and destinations across Luzon.",
    images: ["/images/og-image.jpeg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KLD293KG" />
      <body className={`${montserrat.variable} font-sans bg-[#080A09]`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
