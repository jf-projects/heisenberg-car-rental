import { CarFront, ClipboardList, CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
    {
        number: "01",
        icon: CarFront,
        title: "Choose Your Vehicle",
        description:
            "Browse our available vehicles and choose the one that best suits your travel needs.",
    },
    {
        number: "02",
        icon: ClipboardList,
        title: "Send Your Details",
        description:
            "Tell us your pick-up location, destination, travel date, and number of passengers.",
    },
    {
        number: "03",
        icon: CheckCircle2,
        title: "Confirm Your Booking",
        description:
            "Receive your quotation, review the details, and confirm your reservation.",
    },
    {
        number: "04",
        icon: MapPin,
        title: "Enjoy Your Journey",
        description:
            "Sit back, relax, and enjoy a comfortable and hassle-free travel experience.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="bg-[#0D0B0C] py-24 md:py-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                {/* Section Heading */}
                <div className="max-w-2xl mx-auto text-center mb-16">
                    <span className="text-xs font-semibold tracking-[0.25em] text-rose-400">
                        SIMPLE & CONVENIENT
                    </span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F5F0]">
                        How It Works
                    </h2>
                    <p className="mt-5 text-sm md:text-base leading-relaxed text-[#A9A3A5]">
                        Booking your next journey is simple. Follow these four easy steps
                        and let us take care of the ride.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div key={step.number} className="relative group">
                                {/* Step Number and Icon */}
                                <div className="flex items-center justify-between mb-7">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#48242D] bg-[#1A1013] text-rose-400 transition-all duration-300 group-hover:border-rose-700 group-hover:bg-[#241116]">
                                        <Icon size={25} strokeWidth={1.6} />
                                    </div>
                                    <span className="text-3xl font-medium text-[#35252A]">
                                        {step.number}
                                    </span>
                                </div>

                                {/* Step Content */}
                                <h3 className="text-lg font-semibold text-[#F5F5F0]">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-[#A9A3A5]">
                                    {step.description}
                                </p>

                                {/* Connector */}
                                {index !== steps.length - 1 && (
                                    <div className="hidden xl:flex absolute top-7 -right-6 translate-x-1/2 text-[#48242D]">
                                        <ArrowRight size={18} />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-6 rounded-xl border border-[#3A2229] bg-[#171012] p-8 md:p-10">
                    <div>
                        <h3 className="text-xl md:text-2xl font-semibold text-[#F5F5F0]">
                            Ready for your next journey?
                        </h3>
                        <p className="mt-2 text-sm text-[#A9A3A5]">
                            Let us help you find the right vehicle for your trip.
                        </p>
                    </div>

                    <Link
                        href="/quote"
                        className="inline-flex items-center justify-center gap-3 rounded-md bg-rose-700 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-rose-600"
                    >
                        Get a Quote
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}