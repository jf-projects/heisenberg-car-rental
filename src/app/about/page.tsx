
import Link from "next/link";
import {
    ArrowUpRight,
    ShieldCheck,
    Users,
    CarFront,
    CalendarCheck,
    MapPin,
    Route,
    Target,
    HeartHandshake,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Our Car Rental Service in Pampanga",
    description:
        "Get to know HEISENBERG CAR RENTALS, a private transportation provider based in Angeles City, Pampanga. We offer reliable car rental services, airport transfers, and private rides throughout Luzon.",
    openGraph: {
        title: "About HEISENBERG CAR RENTALS | Angeles City & Pampanga",
        description:
            "Get to know HEISENBERG CAR RENTALS and our commitment to reliable private transportation, airport transfers, and comfortable journeys throughout Luzon.",
        url: "/about",
        type: "website",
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
        canonical: "/about",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const services = [
    {
        icon: ShieldCheck,
        title: "Safe & Reliable Service",
        description: "Your safety and peace of mind are our priorities.",
    },
    {
        icon: Users,
        title: "Professional Drivers",
        description: "Courteous, responsible, and familiar with local and long-distance routes.",
    },
    {
        icon: CarFront,
        title: "Clean & Comfortable Vehicles",
        description: "Well-maintained vehicles for a pleasant travel experience.",
    },
    {
        icon: CalendarCheck,
        title: "Convenient Bookings",
        description: "Advance reservations and urgent transportation requests are welcome, subject to availability.",
    },
    {
        icon: MapPin,
        title: "Door-to-Door Service",
        description: "Convenient pickups and drop-offs based on your preferred locations.",
    },
    {
        icon: Route,
        title: "Flexible Destinations",
        description: "From short city transfers to long-distance trips across Luzon.",
    },
];

const containerClass =
    "w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24";

export default function AboutPage() {
    return (
        <main className="bg-[#080A09] text-[#F5F5F0]">
            {/* HERO */}
            <section className="relative overflow-hidden border-b border-[#3A2229]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(225,29,72,0.10),transparent_55%)]" />

                <div className={`${containerClass} relative z-10 pt-40 pb-24 md:pt-48 md:pb-32`}>
                    <div className="max-w-3xl">
                        <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-rose-400">
                            <span className="h-px w-8 bg-rose-500" />
                            ABOUT US
                        </span>

                        <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl">
                            Driven by Trust.
                            <br />
                            <span className="text-rose-500">
                                Defined by Service.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-base leading-8 text-[#A9A3A5] md:text-lg">
                            Your trusted travel partner for private transportation,
                            airport transfers, and journeys throughout Luzon.
                        </p>
                    </div>
                </div>
            </section>

            {/* WHO WE ARE */}
            <section className="py-24 md:py-32">
                <div className={`${containerClass} grid gap-14 lg:grid-cols-2 lg:items-center`}>
                    <div>
                        <span className="text-xs font-semibold tracking-[0.25em] text-rose-400">
                            WHO WE ARE
                        </span>

                        <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
                            More Than Just
                            <br />
                            Getting You There.
                        </h2>

                        <div className="mt-8 space-y-5 text-sm leading-8 text-[#A9A3A5] md:text-base">
                            <p>
                                HEISENBERG CAR RENTALS is a private transportation
                                and transfer service provider based in Angeles City,
                                Pampanga, serving Manila and destinations throughout Luzon.
                            </p>

                            <p>
                                We are committed to providing safe, reliable, and
                                comfortable transportation with professional drivers
                                who value your time, convenience, and satisfaction.
                            </p>

                            <p>
                                Whether you need a private car with a driver for
                                airport transfers, business appointments, hotel and
                                condo pickups, personal travel, or long-distance
                                journeys, we strive to make every trip smooth,
                                convenient, and hassle-free.
                            </p>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-3 rounded-2xl border border-rose-500/20" />
                        <div className="relative flex min-h-95 flex-col justify-end overflow-hidden rounded-xl border border-[#3A2229] bg-[#171012] p-8 md:min-h-[460px] md:p-12">
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(225,29,72,0.12),transparent_60%)]" />

                            <div className="relative z-10">
                                <span className="text-xs font-semibold tracking-[0.25em] text-rose-400">
                                    HEISENBERG CAR RENTALS
                                </span>

                                <h3 className="mt-5 max-w-md text-3xl font-semibold leading-tight md:text-4xl">
                                    Your Journey.
                                    <br />
                                    Our Priority.
                                </h3>

                                <p className="mt-5 max-w-sm text-sm leading-7 text-[#A9A3A5]">
                                    Providing dependable private transportation
                                    wherever the road takes you.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICE COMMITMENT */}
            <section className="border-y border-[#3A2229] bg-[#0D0B0C] py-24 md:py-32">
                <div className={containerClass}>
                    <div className="max-w-2xl">
                        <span className="text-xs font-semibold tracking-[0.25em] text-rose-400">
                            OUR SERVICE COMMITMENT
                        </span>

                        <h2 className="mt-5 text-3xl font-semibold md:text-5xl">
                            Every Journey Matters.
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-[#A9A3A5] md:text-base">
                            We understand that every journey matters. That is why
                            we focus on dependable service, comfortable vehicles,
                            professional driving, and convenient door-to-door
                            transportation.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-[#A9A3A5] md:text-base">
                            From Angeles City and Clark International Airport to
                            NAIA and anywhere in Metro Manila, as well as long-distance
                            destinations such as Subic, Tarlac, Pangasinan, La Union,
                            Baguio, Laguna, Batangas, Tagaytay, and beyond, we are
                            ready to take you where you need to go.
                        </p>
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="py-24 md:py-32">
                <div className={containerClass}>
                    <div className="mb-14 max-w-2xl">
                        <span className="text-xs font-semibold tracking-[0.25em] text-rose-400">
                            WHY CHOOSE US
                        </span>

                        <h2 className="mt-5 text-3xl font-semibold md:text-5xl">
                            Travel With Confidence.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#A9A3A5] md:text-base">
                            We make every trip more convenient with service you
                            can depend on and comfort you can appreciate.
                        </p>
                    </div>

                    <div className="grid gap-px overflow-hidden rounded-xl border border-[#3A2229] bg-[#3A2229] sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="bg-[#171012] p-8 transition-colors hover:bg-[#211318] md:p-10"
                                >
                                    <Icon
                                        size={28}
                                        strokeWidth={1.5}
                                        className="text-rose-400"
                                    />

                                    <h3 className="mt-7 text-lg font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#A9A3A5]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* MISSION & PROMISE */}
            <section className="border-y border-[#3A2229] bg-[#0D0B0C] py-24 md:py-32">
                <div className={`${containerClass} grid gap-6 md:grid-cols-2`}>
                    <div className="rounded-xl border border-[#3A2229] bg-[#171012] p-8 md:p-12">
                        <Target
                            size={32}
                            strokeWidth={1.5}
                            className="text-rose-400"
                        />

                        <span className="mt-8 block text-xs font-semibold tracking-[0.25em] text-rose-400">
                            OUR MISSION
                        </span>

                        <h3 className="mt-4 text-2xl font-semibold md:text-3xl">
                            Service With Purpose.
                        </h3>

                        <p className="mt-6 text-sm leading-8 text-[#A9A3A5] md:text-base">
                            To provide dependable, comfortable, and accessible
                            private transportation while building lasting
                            relationships through excellent customer service
                            and customer trust.
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#3A2229] bg-[#171012] p-8 md:p-12">
                        <HeartHandshake
                            size={32}
                            strokeWidth={1.5}
                            className="text-rose-400"
                        />

                        <span className="mt-8 block text-xs font-semibold tracking-[0.25em] text-rose-400">
                            OUR PROMISE
                        </span>

                        <h3 className="mt-4 text-2xl font-semibold md:text-3xl">
                            Your Comfort Matters.
                        </h3>

                        <p className="mt-6 text-sm leading-8 text-[#A9A3A5] md:text-base">
                            Every passenger deserves a safe, comfortable, and
                            worry-free journey. We aim to deliver a travel
                            experience you can trust, every time.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 md:py-32">
                <div className={containerClass}>
                    <div className="relative overflow-hidden rounded-2xl border border-[#3A2229] bg-[#171012] px-8 py-16 text-center md:px-16 md:py-24">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.10),transparent_65%)]" />

                        <div className="relative z-10 mx-auto max-w-2xl">
                            <span className="text-xs font-semibold tracking-[0.25em] text-rose-400">
                                HEISENBERG CAR RENTALS
                            </span>

                            <h2 className="mt-6 text-3xl font-semibold leading-tight md:text-5xl">
                                Ready for Your Next Journey?
                            </h2>

                            <p className="mt-6 text-sm leading-7 text-[#A9A3A5] md:text-base">
                                Let us take care of the road while you enjoy
                                the journey. Book your next trip with us.
                            </p>

                            <Link
                                href="/quote"
                                className="mt-9 inline-flex items-center gap-3 rounded-md bg-rose-700 px-7 py-4 text-sm font-semibold text-white transition hover:bg-rose-600"
                            >
                                Get a Quote
                                <ArrowUpRight size={18} />
                            </Link>

                            <p className="mt-8 text-xs tracking-widest text-[#A9A3A5]">
                                YOUR TRUSTED TRAVEL PARTNER. ANYTIME. ANYWHERE.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
