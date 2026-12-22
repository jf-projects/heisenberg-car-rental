
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-[#080A09]">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                {/* Background Image */}
                <Image
                    src="/images/hero-car.jpg"
                    alt="Premium car rental vehicle"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/55" />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-black via-black/75 to-black/20" />

                <div className="absolute inset-0 bg-linear-to-t from-[#080A09] via-transparent to-black/30" />

                {/* Hero Content */}
                <div className="relative z-10 w-full max-w-[1800px] ">
                    <div className="max-w-3xl">

                        {/* Eyebrow */}
                        <div className="flex items-center gap-3 mb-7">
                            <span className="w-10 h-0.5 bg-emerald-500" />
                            <span className="text-emerald-400 text-xs md:text-sm font-semibold tracking-[0.3em] uppercase">
                                Car Rental & Transfers
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-semibold text-white leading-[1.05] tracking-tight">
                            Every Journey.
                            <br />
                            <span className="text-emerald-500">
                                Elevated.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-7 text-gray-300 text-base md:text-lg leading-8 max-w-xl">
                            Experience comfort, convenience, and reliability
                            with vehicles and transportation services
                            tailored to your journey.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mt-10">

                            <Link
                                href="/quote"
                                className="group inline-flex items-center justify-center gap-3 bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-4 rounded-md text-sm font-semibold transition-all duration-300"
                            >
                                Get a Quote
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                            <a
                                href={`https://wa.me/${siteConfig.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-3 border border-white/30 hover:border-emerald-500 hover:bg-emerald-500/10 text-white px-8 py-4 rounded-md text-sm font-semibold transition-all duration-300"
                            >
                                <MessageCircle size={18} />
                                Chat on WhatsApp
                            </a>

                        </div>

                        {/* Bottom Highlights */}
                        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-16 pt-7 border-t border-white/20">
                            {["COMFORT", "RELIABILITY", "CONVENIENCE"].map((item) => (
                                <div key={item} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    <span className="text-[10px] md:text-xs tracking-[0.2em] text-gray-300">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>

        </section>
    );
}
