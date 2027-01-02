import QuoteForm from "@/components/sections/QuoteForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Get a Car Rental Quote in Pampanga | Heisenberg",
    description:
        "Request a car rental quote from HEISENBERG CAR RENTALS. Book private transportation in Angeles City, Pampanga, Clark Airport, Manila, or other destinations across Luzon.",
    openGraph: {
        title: "Get a Car Rental Quote | HEISENBERG CAR RENTALS",
        description:
            "Request a quote for private car rental, Clark Airport transfers, NAIA pickups, and transportation from Pampanga to Manila and beyond.",
        url: "/quote",
        images: [
            {
                url: "/images/og-image.jpeg",
                width: 1200,
                height: 630,
                alt: "HEISENBERG CAR RENTALS - Private Transportation and Transfer Services",
            },
        ],
    },
    alternates: {
        canonical: "/quote",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function QuotePage() {
    return (
        <main className="min-h-screen bg-[#080A09] pt-32">
            <QuoteForm />
        </main>
    );
}