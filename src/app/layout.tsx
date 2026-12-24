
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"],
    variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Car Rental & Transfers",
  description:
    "Car rental and private transportation services. Travel comfortably with Premium Drive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans bg-[#080A09]`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
