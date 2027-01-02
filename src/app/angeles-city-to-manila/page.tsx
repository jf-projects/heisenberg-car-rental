
import type { Metadata } from "next";
import RouteLandingPage from "@/components/routes/RouteLandingPage";

export const metadata: Metadata = {
    title: "Angeles City to Manila Car Rental & Private Transfer",
    description:
        "Book private car rental with driver from Angeles City and Pampanga to Manila. Comfortable transportation for business trips, family travel, and personal journeys.",
    alternates: {
        canonical: "/angeles-city-to-manila",
    },
    openGraph: {
        title: "Angeles City to Manila Private Car Transfer | HEISENBERG",
        description:
            "Arrange private transportation from Angeles City and Pampanga to Manila, Makati, BGC, Taguig, and other Metro Manila destinations.",
        url: "/angeles-city-to-manila",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function AngelesCityToManilaPage() {
    return (
        <RouteLandingPage
            from="Angeles City"
            to="Manila"
            eyebrow="Pampanga to Metro Manila Transfers"
            title="Angeles City to"
            highlightedTitle="Manila Car Rental"
            description="Looking for private transportation from Angeles City to Manila? HEISENBERG CAR RENTALS offers private car rental with a professional driver for business trips, family travel, hotel transfers, and personal journeys."
            destinations={[
                "Makati",
                "Bonifacio Global City",
                "Taguig",
                "Quezon City",
                "Manila",
                "Pasay",
                "Parañaque",
                "Mandaluyong",
                "Other Metro Manila locations",
            ]}
            benefits={[
                "Private transportation from Angeles City and other locations in Pampanga to Metro Manila.",
                "Vehicle options for individuals, families, and larger groups.",
                "Pickup and drop-off arrangements based on your preferred addresses.",
                "Convenient booking inquiries and quotation requests.",
            ]}
            faqs={[
                {
                    question: "Can I book a private car from Angeles City to Manila?",
                    answer: "Yes. You can request private transportation from Angeles City to Manila. Send us your pickup address, destination, travel date, passenger count, and preferred vehicle.",
                },
                {
                    question: "Can you drop me off at Makati or BGC?",
                    answer: "You can request drop-offs in Makati, Bonifacio Global City, Taguig, and other Metro Manila locations. Include your exact destination when requesting a quotation.",
                },
                {
                    question: "What vehicles are available?",
                    answer: "Our vehicle categories include sedans, MPVs/SUVs, and passenger vans. Availability depends on your travel date and booking requirements.",
                },
                {
                    question: "How do I get a quotation?",
                    answer: "Visit our quote page and provide your pickup location, destination, travel date, passenger count, and contact details.",
                },
            ]}
        />
    );
}
