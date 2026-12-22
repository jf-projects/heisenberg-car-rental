
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
    ArrowUpRight,
    Users,
    Briefcase,
    Settings2,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const vehicles = [
    {
        name: "Premium SUV",
        category: "SUV",
        passengers: "7 Passengers",
        luggage: "3 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/suv.jpg",
        description: "A spacious and comfortable SUV, perfect for family trips, business travel, and long-distance journeys.",
    },
    {
        name: "Luxury Sedan",
        category: "Sedan",
        passengers: "5 Passengers",
        luggage: "2 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/sedan.jpg",
        description: "Enjoy a smooth and refined ride with comfort and elegance for business trips and everyday travel.",
    },
    {
        name: "Passenger Van",
        category: "Van",
        passengers: "12 Passengers",
        luggage: "6 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/van.jpg",
        description: "The ideal choice for group travel, airport transfers, family outings, and out-of-town trips.",
    },
    {
        name: "Executive SUV",
        category: "Premium SUV",
        passengers: "7 Passengers",
        luggage: "3 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/executive-suv.jpg",
        description: "Travel in style with a premium SUV offering extra comfort, space, and a refined experience.",
    },
    {
        name: "Compact Sedan",
        category: "Sedan",
        passengers: "5 Passengers",
        luggage: "2 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/compact-sedan.jpg",
        description: "A practical and efficient option for city travel, airport pickups, and daily transportation.",
    },
    {
        name: "Luxury Van",
        category: "Premium Van",
        passengers: "10 Passengers",
        luggage: "5 Bags",
        transmission: "Automatic",
        image: "/images/vehicles/luxury-van.jpg",
        description: "A premium group transportation option with spacious seating and added comfort for longer journeys.",
    },
];

export default function Vehicles() {
    const carouselRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (!carouselRef.current) return;

        carouselRef.current.scrollBy({
            left: direction === "left"
                ? -carouselRef.current.clientWidth
                : carouselRef.current.clientWidth,
            behavior: "smooth",
        });
    };

    return (
        <section id="vehicles" className="bg-[#080A09] py-24 md:py-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">

                {/* Section Heading */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold tracking-[0.25em] text-emerald-500">
                            OUR FLEET
                        </span>
                        <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F5F0]">
                            Find the Right Vehicle for Your Journey
                        </h2>
                        <p className="mt-5 text-[#A3AAA5] leading-relaxed">
                            From comfortable everyday rides to spacious group transportation,
                            we have the right vehicle for every destination.
                        </p>
                    </div>

                    {/* Carousel Controls */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => scroll("left")}
                            aria-label="Previous vehicles"
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#26332B] text-white transition hover:border-emerald-500 hover:bg-emerald-700"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            aria-label="Next vehicles"
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#26332B] text-white transition hover:border-emerald-500 hover:bg-emerald-700"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Vehicle Carousel */}
                <div
                    ref={carouselRef}
                    className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
                >
                    {vehicles.map((vehicle) => (
                        <div
                            key={vehicle.name}
                            className="group w-[85%] sm:w-[48%] xl:w-[calc((100%-3rem)/3)] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#26332B] bg-[#111512] transition-all duration-300 hover:border-emerald-700/70"
                        >
                            {/* Vehicle Image */}
                            <div className="relative aspect-16/10 overflow-hidden bg-[#171D19]">
                                <Image
                                    src={vehicle.image}
                                    alt={vehicle.name}
                                    fill
                                    sizes="(max-width: 640px) 85vw, (max-width: 1280px) 48vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                                    {vehicle.category}
                                </span>
                            </div>

                            {/* Vehicle Details */}
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-[#F5F5F0]">
                                    {vehicle.name}
                                </h3>
                                <p className="mt-2 min-h-12 text-sm leading-relaxed text-[#A3AAA5]">
                                    {vehicle.description}
                                </p>

                                {/* Specifications */}
                                <div className="my-6 grid grid-cols-3 gap-3 border-y border-[#26332B] py-5">
                                    <div className="flex flex-col gap-2">
                                        <Users size={17} className="text-emerald-500" />
                                        <span className="text-xs text-[#A3AAA5]">{vehicle.passengers}</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Briefcase size={17} className="text-emerald-500" />
                                        <span className="text-xs text-[#A3AAA5]">{vehicle.luggage}</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Settings2 size={17} className="text-emerald-500" />
                                        <span className="text-xs text-[#A3AAA5]">{vehicle.transmission}</span>
                                    </div>
                                </div>

                                {/* Quote Button */}
                                <Link
                                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in renting the ${vehicle.name}. Can I get a quote?`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-600"
                                >
                                    Get a Quote <ArrowUpRight size={17} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
