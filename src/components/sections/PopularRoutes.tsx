
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

const routes = [
    {
        from: "Angeles City",
        to: "Clark International Airport",
        label: "Airport Transfer",
        image: "/images/routes/baguio.jpg",
    },
    {
        from: "Angeles City",
        to: "Manila",
        label: "City Transfer",
        image: "/images/routes/baguio.jpg",
    },
    {
        from: "Angeles City",
        to: "Baguio",
        label: "Out of Town",
        image: "/images/routes/baguio.jpg",
    },
    {
        from: "Angeles City",
        to: "Subic",
        label: "Leisure Trip",
        image: "/images/routes/baguio.jpg",
    },
];

export default function PopularRoutes() {
    return (
        <section id="routes" className="bg-[#080A09] py-24 md:py-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">

                {/* Section Heading */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold tracking-[0.25em] text-emerald-500">
                            EXPLORE DESTINATIONS
                        </span>
                        <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F5F0]">
                            Popular Routes
                        </h2>
                        <p className="mt-5 text-[#A3AAA5] leading-relaxed">
                            Wherever you&apos;re headed, enjoy a comfortable and reliable journey
                            with our private transportation services.
                        </p>
                    </div>
                    <span className="text-sm text-[#A3AAA5]">
                        Your journey starts here.
                    </span>
                </div>

                {/* Route Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    {routes.map((route, index) => (
                        <div
                            key={route.to}
                            className="group relative min-h-95 overflow-hidden rounded-2xl bg-[#111512]"
                        >
                            <Image
                                src={route.image}
                                alt={`${route.from} to ${route.to}`}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Image Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />

                            {/* Route Content */}
                            <div className="absolute inset-0 flex flex-col justify-between p-6">
                                <div className="flex justify-between items-start">
                                    <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                                        {route.label}
                                    </span>
                                    <span className="text-sm font-medium text-white/60">
                                        0{index + 1}
                                    </span>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 text-sm text-emerald-400">
                                        <MapPin size={15} />
                                        <span>{route.from}</span>
                                    </div>

                                    <h3 className="mt-2 text-2xl font-semibold text-white">
                                        {route.to}
                                    </h3>

                                    <div className="mt-6 border-t border-white/20 pt-5">
                                        <Link
                                            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                                                `Hi! I would like to get a quote for transportation from ${route.from} to ${route.to}.`
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between text-sm font-medium text-white transition-colors hover:text-emerald-400"
                                        >
                                            Get a Quote
                                            <ArrowUpRight
                                                size={19}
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
