
import type { Metadata } from "next";
import RouteLandingPage from "@/components/routes/RouteLandingPage";

export const metadata: Metadata = {
    title: "Angeles City to Baguio Car Rental & Private Transfer",
    description:
        "Book private car rental with driver from Angeles City and Pampanga to Baguio City. Request comfortable long-distance transportation with HEISENBERG CAR RENTALS.",
    alternates: {
        canonical: "/angeles-city-to-baguio",
    },
    openGraph: {
        title: "Angeles City to Baguio Private Car Transfer | HEISENBERG",
        description:
            "Arrange private transportation from Angeles City and Pampanga to Baguio City for family trips, business travel, and out-of-town journeys.",
        url: "/angeles-city-to-baguio",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function AngelesCityToBaguioPage() {
    return (
        <RouteLandingPage
            from="Angeles City"
            to="Baguio City"
            eyebrow="Pampanga to Northern Luzon Transfers"
            title="Angeles City to"
            highlightedTitle="Baguio Car Rental"
            description="Planning a trip to Baguio City? HEISENBERG CAR RENTALS offers private long-distance transportation from Angeles City and Pampanga to Baguio. Travel with a professional driver and choose a vehicle suited to your passengers, luggage, and travel requirements."
            destinations={[
                "Angeles City",
                "Clark",
                "Dau, Mabalacat",
                "San Fernando, Pampanga",
                "Baguio City",
                "Camp John Hay",
                "Burnham Park",
                "Session Road",
                "Baguio hotels and residences",
            ]}
            benefits={[
                "Private transportation from Angeles City and Pampanga to Baguio City.",
                "Vehicle options for individuals, families, and larger groups.",
                "Pickup and drop-off arrangements based on your preferred locations.",
                "Convenient booking inquiries for family vacations, business trips, and personal travel.",
            ]}
            faqs={[
                {
                    question: "Can I book a private car from Angeles City to Baguio?",
                    answer: "Yes. You can request private transportation from Angeles City and other locations in Pampanga to Baguio City. Provide your pickup address, travel date, passenger count, and preferred vehicle.",
                },
                {
                    question: "Do you offer door-to-door transportation to Baguio?",
                    answer: "You can request pickup and drop-off arrangements at your preferred addresses, including hotels, residences, and other destinations in Baguio.",
                },
                {
                    question: "What vehicles are available for the Baguio trip?",
                    answer: "You can request a sedan, MPV/SUV, or passenger van depending on your group size, luggage, and vehicle availability.",
                },
                {
                    question: "Can I arrange a return trip from Baguio to Pampanga?",
                    answer: "You can include your return-trip requirements when requesting a quotation. Please provide your preferred return date and pickup location.",
                },
                {
                    question: "How do I request a quotation?",
                    answer: "Visit our quote page and provide your pickup location, Baguio destination, travel date, preferred pickup time, passenger count, and contact details.",
                },
            ]}
        />
    );
}
