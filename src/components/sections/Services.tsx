
import { Plane, CarFront, Users, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const services = [
    {
        number: "01",
        icon: Plane,
        title: "Airport Transfers",
        description:
            "Enjoy convenient and reliable airport pick-up and drop-off services. Travel comfortably without worrying about transportation.",
    },
    {
        number: "02",
        icon: CarFront,
        title: "Private Car Rental",
        description:
            "Get around with ease using our comfortable vehicles, perfect for personal trips, business travel, and everyday journeys.",
    },
    {
        number: "03",
        icon: Users,
        title: "Group Transportation",
        description:
            "Travel together with spacious vehicles designed for families, friends, and corporate groups.",
    },
];

export default function Services() {
    return (
        <section id="services" className="bg-[#0D110E] py-24 md:py-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">

                <div className="max-w-2xl mb-14">
                    <span className="text-sm font-semibold tracking-[0.25em] text-emerald-500">
                        WHAT WE OFFER
                    </span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F5F0]">
                        More Than Just a Ride
                    </h2>
                    <p className="mt-5 text-[#A3AAA5] leading-relaxed">
                        From airport pick-ups to private trips, we provide reliable
                        transportation services designed around your journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={service.number}
                                className="group relative flex flex-col min-h-80 overflow-hidden rounded-2xl border border-[#26332B] bg-[#111512] p-8 transition-all duration-300 hover:border-emerald-700/70"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 transition-colors group-hover:bg-emerald-900">
                                        <Icon size={27} strokeWidth={1.6} />
                                    </div>
                                    <span className="text-sm font-medium text-[#59635C]">
                                        {service.number}
                                    </span>
                                </div>

                                <div className="mt-10">
                                    <h3 className="text-xl font-semibold text-[#F5F5F0]">
                                        {service.title}
                                    </h3>
                                    <p className="mt-4 text-sm leading-7 text-[#A3AAA5]">
                                        {service.description}
                                    </p>
                                </div>

                                <Link
                                    href="#quote"
                                    className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                                >
                                    Get a Quote
                                    <ArrowUpRight size={17} />
                                </Link>

                                <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-emerald-500/5 blur-3xl transition-all duration-500 group-hover:bg-emerald-500/10" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
