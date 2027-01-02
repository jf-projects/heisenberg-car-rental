
import type { Metadata } from "next";
import RouteLandingPage from "@/components/routes/RouteLandingPage";

export const metadata: Metadata = {
    title: "Angeles City to Clark Airport Private Transfer",
    description:
        "Book private transportation from Angeles City and Pampanga to Clark International Airport (CRK). Request a comfortable airport transfer with HEISENBERG CAR RENTALS.",
    alternates: {
        canonical: "/angeles-city-to-clark-airport",
    },
    openGraph: {
        title: "Angeles City to Clark Airport Transfer | HEISENBERG",
        description:
            "Arrange private car rental and airport transportation from Angeles City, Clark, and Pampanga to Clark International Airport (CRK).",
        url: "/angeles-city-to-clark-airport",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function AngelesCityToClarkAirportPage() {
    return (
        <RouteLandingPage
            from="Angeles City"
            to="Clark International Airport"
            eyebrow="Clark Airport Transportation"
            title="Angeles City to"
            highlightedTitle="Clark Airport Transfer"
            description="Looking for transportation to Clark International Airport (CRK)? HEISENBERG CAR RENTALS offers private airport transfers from Angeles City and nearby locations in Pampanga, with vehicle options for individual travelers, families, and groups."
            destinations={[
                "Clark International Airport (CRK)",
                "Angeles City",
                "Clark Freeport Zone",
                "Dau, Mabalacat",
                "San Fernando, Pampanga",
                "Nearby hotels",
                "Residential locations",
            ]}
            benefits={[
                "Private airport transportation from Angeles City and Pampanga to Clark International Airport.",
                "Pickup arrangements from residences, hotels, and other preferred locations.",
                "Vehicle options for different passenger and luggage requirements.",
                "Share your flight schedule and pickup details when requesting your booking.",
            ]}
            faqs={[
                {
                    question: "Do you offer transfers from Angeles City to Clark Airport?",
                    answer: "Yes. You can request private transportation from Angeles City and nearby Pampanga locations to Clark International Airport (CRK).",
                },
                {
                    question: "Can you pick me up from my hotel?",
                    answer: "You can request hotel, residential, and other pickup arrangements in Angeles City and surrounding Pampanga locations.",
                },
                {
                    question: "What vehicles can I request?",
                    answer: "You can request a sedan, MPV/SUV, or passenger van depending on your group size, luggage, and vehicle availability.",
                },
                {
                    question: "How can I arrange an airport transfer?",
                    answer: "Submit your pickup address, travel date, preferred pickup time, passenger count, and flight details through our quote page.",
                },
            ]}
        />
    );
}
