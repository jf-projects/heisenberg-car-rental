
import type { Metadata } from "next";
import RouteLandingPage from "@/components/routes/RouteLandingPage";

export const metadata: Metadata = {
    title: "Angeles City to NAIA Airport Transfer",
    description:
        "Arrange private car rental and airport transfers from Angeles City and Pampanga to NAIA Terminals 1, 2, 3, and 4 with HEISENBERG CAR RENTALS.",
    alternates: {
        canonical: "/angeles-city-to-naia",
    },
    openGraph: {
        title: "Angeles City to NAIA Airport Transfer | HEISENBERG",
        description:
            "Book private airport transportation from Angeles City and Pampanga to Ninoy Aquino International Airport (NAIA), Terminals 1–4.",
        url: "/angeles-city-to-naia",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function AngelesCityToNaiaPage() {
    return (
        <RouteLandingPage
            from="Angeles City"
            to="NAIA"
            eyebrow="Private Airport Transportation"
            title="Angeles City to"
            highlightedTitle="NAIA Airport Transfer"
            description="Need a ride from Angeles City or Pampanga to NAIA? HEISENBERG CAR RENTALS provides private airport transportation for departing passengers traveling to Ninoy Aquino International Airport in Metro Manila."
            destinations={[
                "NAIA Terminal 1",
                "NAIA Terminal 2",
                "NAIA Terminal 3",
                "NAIA Terminal 4",
                "Angeles City",
                "Clark",
                "Dau, Mabalacat",
                "San Fernando, Pampanga",
            ]}
            benefits={[
                "Private airport transportation from Angeles City and Pampanga to NAIA.",
                "Pickup arrangements based on your home, hotel, or preferred location.",
                "Vehicle options for individual travelers, families, and groups.",
                "Share your flight schedule and terminal details when requesting your booking.",
            ]}
            faqs={[
                {
                    question: "Can I book a transfer from Angeles City to NAIA?",
                    answer: "Yes. You can request a private airport transfer from Angeles City and other locations in Pampanga to NAIA. Provide your pickup address, travel date, and flight details.",
                },
                {
                    question: "Do you serve all NAIA terminals?",
                    answer: "You can request transportation to NAIA Terminals 1, 2, 3, and 4. Please specify your airline and terminal when booking.",
                },
                {
                    question: "Can I book transportation for my family?",
                    answer: "Yes. Sedan, MPV/SUV, and passenger van options are available to request, depending on your passenger count, luggage, and vehicle availability.",
                },
                {
                    question: "How early should I book my airport transfer?",
                    answer: "We recommend contacting us as early as possible so we can check vehicle availability and coordinate your pickup arrangements.",
                },
            ]}
        />
    );
}
