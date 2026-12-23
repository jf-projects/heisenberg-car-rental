"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, Briefcase, Settings2 } from "lucide-react";
import { siteConfig } from "@/config/site";

const vehicles = [
    {
        name: "Sedan",
        category: "Sedan",
        models: [
            "Hyundai Reina (White)",
            "Suzuki Dzire (Blue)",
            "Toyota Vios (Any Color)",
        ],
        passengers: "5 Passengers",
        luggage: "2 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/sedan.jpg",
        description:
            "Comfortable and practical sedans, perfect for airport transfers, business trips, and everyday transportation.",
    },
    {
        name: "MPV / SUV",
        category: "MPV / SUV",
        models: [
            "Nissan Livina (Red)",
            "Mitsubishi Xpander",
            "Toyota Avanza (Any Color)",
            "Toyota Innova",
        ],
        passengers: "7 Passengers",
        luggage: "3 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/suv.jpg",
        description:
            "Spacious and versatile vehicles, ideal for family trips, airport transfers, business travel, and group transportation.",
    },
    {
        name: "Passenger Van",
        category: "Van",
        models: [
            "Nissan Urban",
            "Toyota Hiace",
            "Toyota Commuter",
        ],
        passengers: "12–15 Passengers",
        luggage: "6 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/van.jpg",
        description:
            "Spacious passenger vans designed for group travel, airport transfers, corporate transportation, and out-of-town trips.",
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
                            Choose Your Ride
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#A3AAA5]">
                            Find the right vehicle for your journey. From comfortable
                            sedans to spacious passenger vans, we have options for
                            every travel need.
                        </p>
                    </div>
                </div>

                {/* Vehicle Cards */}
                <div className="flex items-stretch gap-5 overflow-x-auto snap-x snap-mandatory pb-4 xl:grid xl:grid-cols-3 xl:overflow-visible">
                    {vehicles.map((vehicle) => (
                        <div
                            key={vehicle.name}
                            className="group flex h-full w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[#26332B] bg-[#111512] transition-all duration-300 hover:border-rose-700/70 sm:w-[45%] xl:w-auto"
                        >
                            {/* Vehicle Image */}
                            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-[#171D19]">
                                <Image
                                    src={vehicle.image}
                                    alt={vehicle.name}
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

                                {/* Fixed Description Height */}
                                <p className="mt-2 min-h-[72px] text-xs leading-6 text-[#A3AAA5]">
                                    {vehicle.description}
                                </p>

                                {/* Available Models */}
                                <div className="mt-4 min-h-[112px]">
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-rose-500">
                                        Available Models
                                    </span>
                                    <ul className="mt-2 space-y-1.5">
                                        {vehicle.models.map((model) => (
                                            <li
                                                key={model}
                                                className="flex items-center gap-2 text-xs text-[#C2C9C3]"
                                            >
                                                <span className="h-1 w-1 shrink-0 rounded-full bg-rose-500" />
                                                {model}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Specifications */}
                                <div className="my-4 grid min-h-[65px] grid-cols-3 items-center gap-2 border-y border-[#26332B] py-4">
                                    <div className="flex flex-col gap-1.5">
                                        <Users size={15} className="text-rose-500" />
                                        <span className="text-[10px] text-[#A3AAA5]">
                                            {vehicle.passengers}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <Briefcase size={15} className="text-rose-500" />
                                        <span className="text-[10px] text-[#A3AAA5]">
                                            {vehicle.luggage}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <Settings2 size={15} className="text-rose-500" />
                                        <span className="text-[10px] text-[#A3AAA5]">
                                            {vehicle.transmission}
                                        </span>
                                    </div>
                                </div>

                                {/* Quote Button */}
                                <div className="mt-auto pt-2">
                                    <Link
                                        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                                            `Hi! I'm interested in renting a ${vehicle.name}. Can I get a quote?`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-700 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-rose-600"
                                    >
                                        Get a Quote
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