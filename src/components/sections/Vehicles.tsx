"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, Briefcase, Settings2 } from "lucide-react";

const vehicles = [
    {
        name: "Sedan",
        category: "Sedan",
        models: [
            "Hyundai Reina",
            "Suzuki Dzire",
            "Toyota Vios",
        ],
        passengers: "5 Passengers",
        luggage: "2 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/sedan-car-rental-angeles-city.png",
        description:
            "Comfortable sedans for private car rental, airport transfers, business trips, and everyday transportation around Angeles City, Pampanga, and nearby destinations.",
    },
    {
        name: "MPV / SUV",
        category: "SUV",
        models: [
            "Nissan Livina",
            "Mitsubishi Xpander",
            "Toyota Avanza",
            "Toyota Innova",
        ],
        passengers: "7 Passengers",
        luggage: "3 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/mpv-suv-rental-pampanga.png",
        description:
            "Spacious MPVs and SUVs for family travel, private transportation, airport transfers, and group trips between Pampanga, Manila, and other destinations across Luzon.",
    },
    {
        name: "Passenger Van",
        category: "Van",
        models: [
            "Nissan Urban",
            "Toyota Hiace",
            "Toyota Commuter",
        ],
        passengers: "12 Passengers",
        luggage: "6 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/passenger-van-rental-pampanga.png",
        description:
            "Spacious passenger vans for group transportation, airport transfers, corporate travel, and long-distance trips from Angeles City and Pampanga to destinations across Luzon.",
    },
];

export default function Vehicles() {
    return (
        <section id="vehicles" className="bg-[#080A09] py-20 md:py-28">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                {/* Section Heading */}
                <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-500">
                            Our Fleet
                        </span>
                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F0] md:text-4xl">
                            Our Car Rental Fleet
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#A3AAA5]">
                            Explore our private car rental options in Angeles City and
                            Pampanga. Choose from comfortable sedans, spacious MPVs,
                            SUVs, and passenger vans for airport transfers, Manila trips,
                            family travel, and long-distance journeys.
                        </p>
                    </div>
                </div>

                {/* Vehicle Cards */}
                <div className="flex items-stretch gap-5 overflow-x-auto snap-x snap-mandatory pb-4 xl:grid xl:grid-cols-3 xl:overflow-visible">
                    {vehicles.map((vehicle) => (
                        <div
                            key={vehicle.name}
                            className="group flex h-full w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[#080A09] bg-[#080A09] transition-all duration-300 hover:border-rose-700/70 sm:w-[45%] xl:w-auto"
                        >
                            {/* Vehicle Image */}
                            <div className="relative aspect-video shrink-0 overflow-hidden bg-[#3B0B16]">
                                <Image
                                    src={vehicle.image}
                                    alt={`${vehicle.name} for private car rental and transportation in Angeles City and Pampanga`}
                                    fill
                                    sizes="(max-width: 640px) 78vw, (max-width: 1280px) 45vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                                    {vehicle.category}
                                </span>
                            </div>

                            {/* Vehicle Details */}
                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="text-lg font-semibold text-[#F5F5F0]">
                                    {vehicle.name}
                                </h3>

                                <p className="mt-2 min-h-18 text-xs leading-6 text-[#D0BFC3]">
                                    {vehicle.description}
                                </p>

                                {/* Available Models */}
                                <div className="mt-4 min-h-28">
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-rose-400">
                                        Available Models
                                    </span>
                                    <ul className="mt-2 space-y-1.5">
                                        {vehicle.models.map((model) => (
                                            <li
                                                key={model}
                                                className="flex items-center gap-2 text-xs text-[#E5DADD]"
                                            >
                                                <span className="h-1 w-1 shrink-0 rounded-full bg-rose-500" />
                                                {model}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Specifications */}
                                <div className="my-4 grid min-h-16.25 grid-cols-3 items-center gap-2 border-y border-[#4A1D28] py-4">
                                    <div className="flex flex-col gap-1.5">
                                        <Users size={15} className="text-rose-400" />
                                        <span className="text-[10px] text-[#D0BFC3]">
                                            {vehicle.passengers}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <Briefcase size={15} className="text-rose-400" />
                                        <span className="text-[10px] text-[#D0BFC3]">
                                            {vehicle.luggage}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <Settings2 size={15} className="text-rose-400" />
                                        <span className="text-[10px] text-[#D0BFC3]">
                                            {vehicle.transmission}
                                        </span>
                                    </div>
                                </div>

                                {/* Quote Button */}
                                <div className="mt-auto pt-2">
                                    <Link
                                        href={`/quote?vehicle=${encodeURIComponent(vehicle.category.toLowerCase())}`}
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-700 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-rose-600"
                                    >
                                        BOOK YOUR RIDE
                                        <ArrowUpRight size={15} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}