
"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Hero() {
    const bookingMessage = `WELCOME TO HEISENBERG CAR RENTALS!

Thank you for reaching out to us!

Kindly provide the following details for booking and quotation:

📅 Travel Date & Time:
👤 Name:
📱 Contact Number:
📍 Pick-up Address:
🏁 Drop-off Address:
👥 Total Pax:
🧳 Luggage / Bags:
📝 Remarks:

Thank you for considering HEISENBERG CAR RENTALS!
We look forward to serving you! 🚘`;

    // Clean phone number
    const phoneNumber = siteConfig.whatsapp.replace(/\D/g, "");

    // WhatsApp URLs
    const whatsappBookingUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(bookingMessage)}`;
    const whatsappBookingAppUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(bookingMessage)}`;

    const handleWhatsAppClick = (
        event: React.MouseEvent<HTMLAnchorElement>
    ) => {
        event.preventDefault();

        // Play WAV sound
        const audio = new Audio("/sounds/accelaration.wav");
        audio.volume = 0.7;

        audio.play().catch((error) => {
            console.error("Audio playback failed:", error);
        });

        // Try opening WhatsApp app
        window.location.href = whatsappBookingAppUrl;

        // Fallback to WhatsApp Web
        setTimeout(() => {
            window.location.href = whatsappBookingUrl;
        }, 1500);
    };

    const handleGetQuoteClick = () => {
        const audio = new Audio("/sounds/accelaration.wav");
        audio.volume = 0.7;

        audio.play().catch((error) => {
            console.error("Audio playback failed:", error);
        });
    };

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-[#080A09]">
            {/* Background Video */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/images/hero-car.jpg"
                // className="absolute inset-0 h-full w-full object-cover object-center"
                className="absolute inset-0 h-full w-full object-cover object-[center_60%]"
            >
                <source src="/videos/hero-video-alt.mp4" type="video/mp4" />
            </video>

            {/* Lighter Video Overlay */}
            {/* <div className="absolute inset-0 bg-black/10" /> */}

            {/* Subtle Gradient Overlays */}
            {/* <div className="absolute inset-0 bg-linear-to-r from-black/45 via-black/15 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-[#080A09]/45 via-transparent to-black/5" /> */}

            {/* Hero Content */}
            <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24 pt-36 pb-20 md:pt-40 md:pb-24">
                <div className="max-w-3xl">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-3 mb-7">
                        <span className="w-10 h-0.5 bg-rose-500" />
                        <span className="text-white-500 text-xs md:text-sm font-semibold tracking-[0.3em] uppercase">
                            Heisenberg Private Transportation & Transfer Services
                        </span>
                    </div>

                    {/* Heading */}
                    {/* <h1 className="font-(family-name:--font-montserrat) text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
                        Your Journey.
                        <br />
                        <span className="text-rose-500">Our Priority.</span>
                    </h1> */}

                    <h1 className="font-(family-name:--font-montserrat) text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight">
                        Car Rental in{" "}
                        <span className="text-rose-500">Angeles City & Pampanga.</span>
                    </h1>
                    <p className="mt-4 text-lg sm:text-xl font-semibold text-white">
                        Your Journey. Our Priority.
                    </p>
                    {/* Description */}
                    {/* Description */}
                    <p className="mt-6 text-sm md:text-base leading-7 text-gray-300 max-w-lg">
                        Looking for car rental in Angeles City or Pampanga? HEISENBERG
                        CAR RENTALS provides private car rental with professional
                        drivers for comfortable and reliable transportation. Whether
                        you need Clark Airport transfers, NAIA airport pickup and
                        drop-off, trips to Metro Manila, or long-distance travel
                        across Luzon, we&apos;re ready to take you to your destination.
                    </p>

                    {/* CTA Buttons */}
                    <div className="font-(family-name:--font-montserrat) flex flex-col sm:flex-row gap-4 mt-10">
                        {/* Get a Quote - Goes to Quote Page */}
                        <Link
                            href="/quote"
                            onClick={handleGetQuoteClick}
                            className="group inline-flex items-center justify-center gap-4 bg-rose-700 hover:bg-rose-600 text-white px-8 py-4 rounded-md transition-all duration-300"
                        >
                            <span className="flex flex-col items-start">
                                <span className="text-lg md:text-xl font-extrabold tracking-wide">
                                    GET A QUOTE
                                </span>
                                <span className="text-xs md:text-sm font-semibold tracking-wider text-white/80">
                                    Request Your Free Quote
                                </span>
                            </span>

                            <ArrowUpRight
                                size={24}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>

                        {/* Book Your Ride - Opens WhatsApp */}
                        <a
                            href={whatsappBookingUrl}
                            onClick={handleWhatsAppClick}
                            className="inline-flex items-center justify-center gap-4 border border-[#D4AF37] bg-[#D4AF37] hover:bg-[#C5A028] hover:border-[#C5A028] text-[#080A09] px-8 py-4 rounded-md transition-all duration-300"
                        >
                            <MessageCircle size={26} />

                            <span className="flex flex-col items-start">
                                <span className=" text-lg md:text-xl font-extrabold tracking-wide">
                                    BOOK YOUR RIDE
                                </span>
                                <span className="text-xs md:text-sm font-semibold tracking-wider">
                                    Available 24/7
                                </span>
                            </span>
                        </a>
                    </div>

                    {/* Bottom Highlights */}
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-16 pt-7 border-t border-white/20">
                        {["SAFE", "RELIABLE", "AFFORDABLE"].map((item) => (
                            <div key={item} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                <span className="text-[10px] md:text-xs tracking-[0.2em] text-gray-300">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div>
                        {/* <p className="mt-3 max-w-xl text-sm leading-6 text-[#A3AAA5]">
                            Your go-to car rental service 💯
                            Trusted by satisfied client
                        </p> */}

                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#A3AAA5]">
                            Your trusted private car rental and transportation service
                            in Angeles City, Pampanga.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
