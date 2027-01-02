
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const routes = [
    {
        title: "Angeles City & Pampanga",
        label: "Home Base",
        description:
            "Private car rental and transportation services throughout Angeles City, Clark, and Pampanga, including airport pickups, local transfers, and trips to nearby destinations.",
        destinations: [
            "Angeles City",
            "Clark International Airport",
            "Clark Freeport Zone",
            "Dau, Mabalacat",
            "San Fernando",
            "Mexico",
            "Magalang",
            "Porac",
            "Guagua",
        ],
        image: "/images/routes/car-rental-angeles-city-pampanga.jpg",
    },
    {
        title: "Manila & Metro Manila",
        label: "City Transfers",
        description:
            "Convenient private car transfers from Angeles City and Pampanga to Makati, BGC, Taguig, Quezon City, Manila, and other Metro Manila destinations.",
        destinations: [
            "NAIA Terminals 1–4",
            "Makati",
            "Bonifacio Global City",
            "Taguig",
            "Quezon City",
            "Manila",
            "Pasay",
            "Parañaque",
            "Mandaluyong",
        ],
        image: "/images/routes/private-car-transfer-manila.jpg",
    },
    {
        title: "North Luzon",
        label: "Out of Town",
        description:
            "Comfortable long-distance car transfers from Pampanga to Subic, Bataan, Zambales, Tarlac, Pangasinan, La Union, Baguio, and other destinations in Northern Luzon.",
        destinations: [
            "Subic",
            "Olongapo",
            "Bataan",
            "Zambales",
            "Tarlac",
            "Pangasinan",
            "La Union",
            "Baguio City",
        ],
        image: "/images/routes/pampanga-to-baguio-car-transfer.jpg",
    },
    {
        title: "South Luzon",
        label: "Leisure & Business",
        description:
            "Private transportation from Angeles City and Pampanga to Southern Luzon destinations, including Cavite, Laguna, Batangas, Quezon Province, and Tagaytay.",
        destinations: [
            "Cavite",
            "Laguna",
            "Batangas",
            "Tagaytay",
            "Quezon Province",
        ],
        image: "/images/routes/pampanga-to-south-luzon-transfers.jpg",
    },
    {
        title: "Airport Transfers",
        label: "Airport Pickup & Drop-off",
        description:
            "Reliable private airport transfers between Angeles City, Pampanga, Clark International Airport (CRK), and NAIA Terminals 1, 2, 3, and 4.",
        destinations: [
            "Clark International Airport (CRK)",
            "NAIA Terminal 1",
            "NAIA Terminal 2",
            "NAIA Terminal 3",
            "NAIA Terminal 4",
        ],
        image: "/images/routes/naia-clark-airport-transfers.jpg",
    },
];

export default function PopularRoutes() {
    return (
        <section id="routes" className="bg-[#080A09] py-24 md:py-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                {/* Section Heading */}
                {/* Section Heading */}
                <div className="relative mb-14 overflow-hidden rounded-2xl border border-[#26332B] bg-[#080A09] px-6 py-10 md:px-10 md:py-14">
                    {/* Decorative Background */}
                    <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border border-rose-500/10" />
                    <div className="pointer-events-none absolute -right-2 -top-12 h-56 w-56 rounded-full border border-rose-500/10" />

                    <div className="relative z-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
                        {/* Heading */}
                        <div>
                            <div className="mb-7 flex items-center gap-3">

                                <span className="h-px w-10 bg-rose-500/60" />
                                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A3AAA5]">
                                    Our Destinations
                                </span>
                            </div>

                            {/* <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F5F0] md:text-5xl lg:text-6xl">
                                Wherever the Road
                                <span className="block text-rose-500">
                                    Takes You.
                                </span>
                            </h2> */}

                            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F5F0] md:text-5xl lg:text-6xl">
                                Car Rental Routes Across
                                <span className="block text-rose-500">
                                    Pampanga, Manila & Luzon.
                                </span>
                            </h2>
                        </div>

                        {/* Description */}
                        <div className="max-w-lg lg:ml-auto">

                            <p className="text-sm leading-7 text-[#C2C9C3]">
                                HEISENBERG CAR RENTALS offers private car rental and
                                transportation services in Angeles City and Pampanga,
                                with convenient transfers to Manila and destinations
                                throughout Luzon.
                            </p>

                            <p className="mt-3 text-sm leading-7 text-[#A3AAA5]">
                                From airport transfers and business trips to family getaways
                                and long-distance journeys, enjoy comfortable rides with
                                professional drivers.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500">
                                <span>Pampanga</span>
                                <span className="text-[#526057]">/</span>
                                <span>Manila</span>
                                <span className="text-[#526057]">/</span>
                                <span>North & South Luzon</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Destination Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {routes.map((route, index) => (
                        <div
                            key={route.title}
                            className="group flex flex-col overflow-hidden rounded-xl border border-[#26332B] bg-[#080A09] transition-all duration-300 hover:border-rose-700/70"
                        >
                            {/* Destination Image */}
                            <div className="relative aspect-video overflow-hidden bg-[#171D19]">
                                <Image
                                    src={route.image}
                                    alt={`${route.title} for private transportation and car rental services by HEISENBERG CAR RENTALS`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

                                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
                                    {route.label}
                                </span>

                                <span className="absolute bottom-4 right-4 text-xs font-medium tracking-widest text-white/70">
                                    0{index + 1}
                                </span>
                            </div>

                            {/* Destination Details */}
                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="text-lg font-semibold text-[#F5F5F0]">
                                    {route.title}
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-[#A3AAA5]">
                                    {route.description}
                                </p>

                                {/* Popular Destinations */}
                                <div className="mt-5">
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-rose-500">
                                        Popular Destinations
                                    </span>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {route.destinations.slice(0, 5).map((destination) => (
                                            <span
                                                key={destination}
                                                className="rounded-md border border-[#26332B] bg-[#171D19] px-2.5 py-1.5 text-[10px] text-[#C2C9C3]"
                                            >
                                                {destination}
                                            </span>
                                        ))}

                                        {route.destinations.length > 5 && (
                                            <span className="rounded-md bg-rose-900/30 px-2.5 py-1.5 text-[10px] text-rose-400">
                                                +{route.destinations.length - 5} more
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Quote Link */}
                                <div className="mt-auto pt-5">
                                    <div className="border-t border-[#26332B] pt-4">
                                        <Link
                                            href={`/quote?from=${encodeURIComponent(route.title.toLowerCase())}&to=${encodeURIComponent(route.title.toLowerCase())}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between text-xs font-semibold text-[#F5F5F0] transition-colors hover:text-rose-400"
                                        >
                                            Get a Quote
                                            <ArrowUpRight
                                                size={17}
                                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
