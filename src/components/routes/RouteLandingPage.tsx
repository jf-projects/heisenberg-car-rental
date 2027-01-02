
import Link from "next/link";

type RouteLandingPageProps = {
    from: string;
    to: string;
    eyebrow: string;
    title: string;
    highlightedTitle: string;
    description: string;
    destinations: string[];
    benefits: string[];
    faqs: {
        question: string;
        answer: string;
    }[];
};

export default function RouteLandingPage({
    from,
    to,
    eyebrow,
    title,
    highlightedTitle,
    description,
    destinations,
    benefits,
    faqs,
}: RouteLandingPageProps) {
    const quoteUrl = `/quote?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;

    return (
        <main className="bg-[#080A09] text-white">
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#E11D48]/15 via-transparent to-transparent" />

                <div className="relative w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24 py-24 md:py-32">
                    <div className="max-w-3xl">
                        <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#E11D48]">
                            {eyebrow}
                        </span>

                        <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight">
                            {title}{" "}
                            <span className="text-[#E11D48]">
                                {highlightedTitle}
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base md:text-lg leading-8 text-[#A3AAA5]">
                            {description}
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href={quoteUrl}
                                className="inline-flex items-center justify-center rounded-md bg-[#D4AF37] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#E5C65A]"
                            >
                                Get a Quote
                                <span className="ml-2">↗</span>
                            </Link>

                            <Link
                                href="/#vehicles"
                                className="inline-flex items-center justify-center rounded-md border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#E11D48] hover:text-[#E11D48]"
                            >
                                View Our Vehicles
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Route Overview */}
            <section className="py-20 md:py-24">
                <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#E11D48]">
                                Private Transportation
                            </span>

                            <h2 className="mt-4 text-3xl md:text-4xl font-black leading-tight">
                                Private Car Rental from {from} to {to}
                            </h2>

                            <p className="mt-6 text-sm md:text-base leading-8 text-[#A3AAA5]">
                                HEISENBERG CAR RENTALS provides private
                                transportation with a professional driver
                                for travelers going from {from} to {to}.
                                Whether you are traveling for business,
                                family visits, airport connections, or
                                personal trips, we can help arrange
                                transportation based on your travel needs.
                            </p>

                            <p className="mt-4 text-sm md:text-base leading-8 text-[#A3AAA5]">
                                Enjoy a private ride with convenient pickup
                                arrangements and a vehicle suited to your
                                passenger and luggage requirements. Contact
                                us to discuss your preferred schedule and
                                request a quotation.
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-[#111512] p-7 md:p-9">
                            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#E11D48]">
                                Why Choose Us
                            </span>

                            <h2 className="mt-4 text-2xl font-bold">
                                Travel with Convenience and Comfort
                            </h2>

                            <div className="mt-7 space-y-5">
                                {benefits.map((benefit, index) => (
                                    <div
                                        key={benefit}
                                        className="flex gap-4"
                                    >
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E11D48]/15 text-sm font-bold text-[#E11D48]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <p className="pt-1 text-sm leading-7 text-[#C2C9C3]">
                                            {benefit}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Destinations */}
            <section className="border-y border-white/10 bg-[#0D100E] py-20">
                <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#E11D48]">
                            Areas We Serve
                        </span>

                        <h2 className="mt-4 text-3xl md:text-4xl font-black">
                            Pickup and Drop-off Locations
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#A3AAA5]">
                            We accommodate pickup and drop-off arrangements
                            between {from} and {to}. Contact us with your
                            exact addresses so we can help arrange your trip.
                        </p>
                    </div>

                    <div className="mt-9 flex flex-wrap gap-3">
                        {destinations.map((destination) => (
                            <span
                                key={destination}
                                className="rounded-md border border-white/10 bg-[#111512] px-5 py-3 text-sm text-[#D4DAD5]"
                            >
                                {destination}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vehicles */}
            <section id="vehicles" className="py-20 md:py-24">
                <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#E11D48]">
                            Our Fleet
                        </span>

                        <h2 className="mt-4 text-3xl md:text-4xl font-black">
                            Choose the Right Vehicle for Your Trip
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#A3AAA5]">
                            Choose from our available vehicle categories
                            depending on your passenger count, luggage,
                            and travel requirements.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {[
                            {
                                name: "Sedan",
                                models: "Hyundai Reina, Suzuki Dzire, Toyota Vios",
                                detail: "Ideal for smaller groups and everyday private transportation.",
                            },
                            {
                                name: "MPV / SUV",
                                models: "Nissan Livina, Mitsubishi Xpander, Toyota Avanza, Toyota Innova",
                                detail: "A spacious option for families and passengers with additional luggage.",
                            },
                            {
                                name: "Passenger Van",
                                models: "Nissan Urban, Toyota Hiace, Toyota Commuter",
                                detail: "Suitable for larger groups and group transportation.",
                            },
                        ].map((vehicle) => (
                            <div
                                key={vehicle.name}
                                className="rounded-xl border border-white/10 bg-[#111512] p-7"
                            >
                                <h3 className="text-xl font-bold">
                                    {vehicle.name}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-[#E11D48]">
                                    {vehicle.models}
                                </p>

                                <p className="mt-3 text-sm leading-7 text-[#A3AAA5]">
                                    {vehicle.detail}
                                </p>

                                <Link
                                    href={quoteUrl}
                                    className="mt-6 inline-flex text-sm font-bold text-white transition hover:text-[#E11D48]"
                                >
                                    Request This Vehicle →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="border-t border-white/10 bg-[#0D100E] py-20 md:py-24">
                <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#E11D48]">
                            Frequently Asked Questions
                        </span>

                        <h2 className="mt-4 text-3xl md:text-4xl font-black">
                            Questions About Your Trip
                        </h2>
                    </div>

                    <div className="mt-10 max-w-4xl space-y-4">
                        {faqs.map((faq) => (
                            <div
                                key={faq.question}
                                className="rounded-lg border border-white/10 bg-[#111512] p-6"
                            >
                                <h3 className="text-base font-bold text-white">
                                    {faq.question}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#A3AAA5]">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 md:py-24">
                <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="rounded-xl border border-[#E11D48]/30 bg-gradient-to-br from-[#1A0B0E] to-[#111512] px-7 py-12 text-center md:px-12 md:py-16">
                        <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#E11D48]">
                            HEISENBERG CAR RENTALS
                        </span>

                        <h2 className="mt-5 text-3xl md:text-4xl font-black">
                            Planning Your Trip from {from} to {to}?
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A3AAA5]">
                            Let us help arrange your private transportation.
                            Send us your travel details and request a quotation.
                        </p>

                        <Link
                            href={quoteUrl}
                            className="mt-8 inline-flex items-center justify-center rounded-md bg-[#D4AF37] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#E5C65A]"
                        >
                            Request a Car Rental Quote ↗
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
