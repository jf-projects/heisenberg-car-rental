
import {
    CarFront,
    Plane,
    Route,
    MapPin,
    Hotel,
    BriefcaseBusiness,
    Navigation,
    Compass,
    ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const services = [
    {
        number: "01",
        icon: CarFront,
        title: "Private Car Rental with Driver",
        description:
            "Enjoy convenient and comfortable private transportation with a dedicated driver. Ideal for personal trips, family travel, business appointments, and everyday transportation.",
    },
    {
        number: "02",
        icon: Plane,
        title: "Airport Transfers",
        description:
            "Reliable airport pickup and drop-off services for arriving and departing passengers at Clark International Airport (CRK) and Ninoy Aquino International Airport (NAIA) Terminals 1, 2, 3, and 4.",
    },
    {
        number: "03",
        icon: Route,
        title: "Pampanga – Manila Transfers",
        description:
            "Convenient point-to-point transportation between Angeles City, Clark, anywhere in Pampanga, and Metro Manila. Perfect for passengers who prefer private, direct, and hassle-free travel.",
    },
    {
        number: "04",
        icon: MapPin,
        title: "Long-Distance & Out-of-Town Trips",
        description:
            "Travel comfortably to destinations across Luzon, including Subic, Bataan, Zambales, Tarlac, Pangasinan, La Union, Baguio, Cavite, Laguna, Batangas, and Tagaytay. Other destinations are available upon request.",
    },
    {
        number: "05",
        icon: Hotel,
        title: "Hotel, Condo & Residential Transfers",
        description:
            "Convenient door-to-door pickups and drop-offs from hotels, condominiums, residences, and other preferred locations.",
    },
    {
        number: "06",
        icon: BriefcaseBusiness,
        title: "Corporate & Business Travel",
        description:
            "Dependable transportation for business meetings, corporate appointments, site visits, and professional engagements.",
    },
    {
        number: "07",
        icon: Navigation,
        title: "City-to-City & Point-to-Point Transfers",
        description:
            "Private transportation between cities and provinces without the inconvenience of multiple transfers or unnecessary stops.",
    },
    {
        number: "08",
        icon: Compass,
        title: "Customized Travel & Private Tours",
        description:
            "Planning a personal trip, family getaway, or out-of-town adventure? We accommodate customized transportation arrangements based on your preferred itinerary and destination.",
    },
];
export default function Services() {
    return (
        <section id="services" className="bg-[#0D110E] py-24 md:py-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">

                <div className="max-w-2xl mb-14">
                    <span className="text-sm font-semibold tracking-[0.25em] text-rose-500">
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

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={service.number}
                                className="group relative flex flex-col min-h-64 overflow-hidden rounded-xl border border-[#26332B] bg-[#111512] p-6 transition-all duration-300 hover:border-rose-700/70"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rose-950 text-rose-400 transition-colors group-hover:bg-rose-900">
                                        <Icon size={23} strokeWidth={1.6} />
                                    </div>
                                    <span className="text-xs font-medium text-[#59635C]">
                                        {service.number}
                                    </span>
                                </div>

                                <div className="mt-6">
                                    <h3 className="text-lg font-semibold text-[#F5F5F0]">
                                        {service.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-[#A3AAA5]">
                                        {service.description}
                                    </p>
                                </div>

                                <Link
                                    href="/quote"
                                    className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-medium text-rose-400 transition-colors hover:text-rose-300"
                                >
                                    Get a Quote
                                    <ArrowUpRight size={17} />
                                </Link>

                                <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-rose-500/5 blur-3xl transition-all duration-500 group-hover:bg-rose-500/10" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
