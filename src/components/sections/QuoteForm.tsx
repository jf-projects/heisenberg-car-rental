
"use client";

import { FormEvent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
    ArrowUpRight,
    Route,
    LoaderCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import LocationAutocomplete from "./LocationAutocomplete";
import type { FeatureCollection } from "geojson";

const RouteMap = dynamic(
    () => import("./RouteMap"),
    {
        ssr: false,
        loading: () => (
            <div className="h-80 w-full animate-pulse rounded-xl bg-gray-200" />
        ),
    }
);

type Coordinates = {
    lat: number;
    lon: number;
};

type RouteData = {
    pickup: Coordinates;
    dropoff: Coordinates;
    geometry: FeatureCollection;
    distance: number;
    duration: number;
};

export default function QuoteForm() {
    const [minDate, setMinDate] = useState("");
    const [pickup, setPickup] = useState("");
    const [dropoff, setDropoff] = useState("");
    const [vehicle, setVehicle] = useState("");
    const [routeData, setRouteData] = useState<RouteData | null>(null);
    const [loadingRoute, setLoadingRoute] = useState(false);
    const [routeError, setRouteError] = useState("");

    // Set minimum date and read optional URL parameters
    useEffect(() => {
        const today = new Date();
        const localDate = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0"),
        ].join("-");

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMinDate(localDate);

        const params = new URLSearchParams(window.location.search);

        const formatLocation = (value: string) =>
            value
                .replace(/[-_]+/g, " ")
                .trim()
                .replace(/\b\w/g, (char) => char.toUpperCase());

        const from = params.get("from");
        const to = params.get("to");
        const vehicleParam = params.get("vehicle");

        if (from) setPickup(formatLocation(from));
        if (to) setDropoff(formatLocation(to));

        if (vehicleParam) {
            const normalizedVehicle = vehicleParam
                .replace(/[-_]+/g, " ")
                .trim()
                .toLowerCase();

            const vehicles = [
                "SUV",
                "Sedan",
                "Van",
                "Any Available Vehicle",
            ];

            const matchedVehicle = vehicles.find(
                (item) => item.toLowerCase() === normalizedVehicle
            );

            if (matchedVehicle) setVehicle(matchedVehicle);
        }
    }, []);

    const handlePreviewRoute = async () => {
        if (!pickup.trim() || !dropoff.trim()) {
            setRouteError("Please enter both pickup and drop-off locations.");
            return;
        }

        const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;

        if (!apiKey) {
            setRouteError("Geoapify API key is missing. Please check your .env.local file.");
            return;
        }

        setLoadingRoute(true);
        setRouteError("");
        setRouteData(null);

        try {
            const geocode = async (address: string): Promise<Coordinates> => {
                const params = new URLSearchParams({
                    text: address,
                    format: "json",
                    limit: "1",
                    apiKey,
                });

                const response = await fetch(
                    `https://api.geoapify.com/v1/geocode/search?${params}`
                );

                if (!response.ok) {
                    throw new Error("Unable to find the entered location.");
                }

                const data = await response.json();
                const result = data.results?.[0];

                if (!result) {
                    throw new Error(`Location not found: ${address}`);
                }

                return {
                    lat: result.lat,
                    lon: result.lon,
                };
            };

            const [pickupCoordinates, dropoffCoordinates] = await Promise.all([
                geocode(pickup),
                geocode(dropoff),
            ]);

            const routeParams = new URLSearchParams({
                waypoints: `${pickupCoordinates.lat},${pickupCoordinates.lon}|${dropoffCoordinates.lat},${dropoffCoordinates.lon}`,
                mode: "drive",
                format: "geojson",
                apiKey,
            });

            const routeResponse = await fetch(
                `https://api.geoapify.com/v1/routing?${routeParams}`
            );

            if (!routeResponse.ok) {
                throw new Error("Unable to calculate the route. Please try again.");
            }

            const routeResult = await routeResponse.json();
            const feature = routeResult.features?.[0];

            if (!feature?.geometry) {
                throw new Error("No driving route was found for these locations.");
            }

            setRouteData({
                pickup: pickupCoordinates,
                dropoff: dropoffCoordinates,
                geometry: {
                    type: "FeatureCollection",
                    features: [feature],
                },
                distance: feature.properties?.distance ?? 0,
                duration: feature.properties?.time ?? 0,
            });
        } catch (error) {
            setRouteError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong while calculating the route."
            );
        } finally {
            setLoadingRoute(false);
        }
    };

    const formatDistance = (meters: number) => {
        return `${(meters / 1000).toFixed(1)} km`;
    };

    const formatDuration = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.round((seconds % 3600) / 60);

        if (hours === 0) return `${minutes} mins`;
        if (minutes === 0) return `${hours} hr`;
        return `${hours} hr ${minutes} mins`;
    };

    // Format date as MM-DD-YYYY - Weekday
    const formatDate = (date: FormDataEntryValue | null) => {
        if (!date) return "One-way";

        const [year, month, day] = String(date).split("-");
        const parsedDate = new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );

        const formattedDate = `${month}-${day}-${year}`;
        const weekday = parsedDate.toLocaleDateString("en-US", {
            weekday: "long",
        });

        return `${formattedDate} - ${weekday}`;
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        const message = `
*NEW BOOKING INQUIRY*

*Contact Details*
Name: ${form.get("name")}
Phone: ${form.get("phone")}

*Trip Details*
Pickup Location: ${form.get("pickup")}
Drop-off Location: ${form.get("dropoff")}
Pickup Date: ${formatDate(form.get("pickupDate"))}
Pickup Time: ${form.get("pickupTime")}
Return Date: ${formatDate(form.get("returnDate"))}
Vehicle: ${form.get("vehicle")}
Passengers: ${form.get("passengers")}

*Additional Message*
${form.get("message") || "None"}
        `.trim();

        const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, "_blank");
    };

    const inputClass =
        "w-full bg-[#F5F6F5] border border-[#D9DFDA] px-4 py-3.5 text-sm text-[#111713] outline-none transition placeholder:text-[#929B95] focus:border-[#E11D48] focus:bg-white focus:ring-2 focus:ring-[#E11D48]/10";

    const labelClass = "mb-2 block text-sm font-semibold text-[#26332B]";

    const sectionTitleClass =
        "mb-5 text-sm font-bold tracking-wider text-[#E11D48] uppercase";

    return (
        <section className="pb-24 pt-6 md:pb-32">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
                    {/* LEFT CONTENT */}
                    <div>
                        <span className="text-xs font-semibold tracking-[0.25em] text-[#E11D48] uppercase">
                            Let&apos;s Get You Moving
                        </span>


                        <h1 className="mt-5 text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight text-white">
                            Get a Car Rental Quote
                            <span className="block text-[#E11D48]">
                                in Angeles City & Pampanga
                            </span>
                        </h1>


                        <p className="mt-6 max-w-md text-[#A3AAA5] leading-relaxed">
                            Tell us about your trip and we&apos;ll help you find the
                            right vehicle for your journey. Get in touch with us
                            for a personalized quote.
                        </p>

                        <div className="mt-12 space-y-6">
                            {/* <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#f3eeef] text-[#E11D48]">
                                    <MessageCircle size={21} />
                                </div>
                                <div>
                                    <h3 className="font-medium text-white">Quick Response</h3>
                                    <p className="mt-1 text-sm text-[#A3AAA5]">
                                        We&apos;ll get back to you as soon as possible.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#f3eeef] text-[#E11D48]">
                                    <MapPin size={21} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-medium text-white">Flexible Destinations</h3>
                                    <p className="mt-1 text-sm text-[#A3AAA5]">
                                        We provide private transportation for:
                                    </p>
                                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                                        {[
                                            "PAMPANGA TRANSFERS",
                                            "MANILA TRANSFERS",
                                            "CLARK AIRPORT TRANSFERS",
                                            "NAIA AIRPORT TRANSFERS",
                                            "LONG-DISTANCE TRIPS",
                                            "OUT-OF-TOWN TRAVEL",
                                        ].map((service) => (
                                            <li
                                                key={service}
                                                className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#D4CBCD]"
                                            >
                                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]" />
                                                {service}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#f3eeef] text-[#E11D48]">
                                    <CalendarDays size={21} />
                                </div>
                                <div>
                                    <h3 className="font-medium text-white">Personalized Booking</h3>
                                    <p className="mt-1 text-sm text-[#A3AAA5]">
                                        Choose your preferred schedule and vehicle.
                                    </p>
                                </div>
                            </div> */}
                        </div>
                    </div>

                    {/* WHITE QUOTE FORM */}
                    <div className="bg-white p-6 md:p-10 shadow-2xl">
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold text-[#111713]">
                                Your Trip Details
                            </h2>
                            <p className="mt-2 text-sm text-[#68716B]">
                                Fill out the form below to request your quote.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* CONTACT DETAILS */}
                            <div>
                                <h3 className={sectionTitleClass}>
                                    01 / Contact Information
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Full Name *</label>
                                        <input
                                            name="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    {/* <div>
                                        <label className={labelClass}>Email Address *</label>
                                        <input
                                            name="email"
                                            type="email"
                                            placeholder="your@email.com"
                                            className={inputClass}
                                            required
                                        />
                                    </div> */}

                                    <div>
                                        <label className={labelClass}>Phone Number *</label>
                                        <input
                                            name="phone"
                                            type="tel"
                                            placeholder="+63 9XX XXX XXXX"
                                            className={inputClass}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="h-px bg-[#E5E9E6]" />

                            {/* TRIP DETAILS */}
                            <div>
                                <h3 className={sectionTitleClass}>
                                    02 / Trip Information
                                </h3>

                                <div className="space-y-5">
                                    {/* PICKUP LOCATION */}
                                    <div>
                                        <label className={labelClass}>Pickup Location *</label>
                                        <LocationAutocomplete
                                            name="pickup"
                                            type="pickup"
                                            value={pickup}
                                            placeholder="Search pickup location..."
                                            className={inputClass}
                                            required
                                            onChange={(value) => {
                                                setPickup(value);
                                                setRouteData(null);
                                                setRouteError("");
                                            }}
                                            onSelect={(value) => {
                                                setPickup(value);
                                                setRouteData(null);
                                                setRouteError("");
                                            }}
                                        />
                                    </div>

                                    {/* DROP-OFF LOCATION */}
                                    <div>
                                        <label className={labelClass}>Drop-off Location *</label>
                                        <LocationAutocomplete
                                            name="dropoff"
                                            type="dropoff"
                                            value={dropoff}
                                            placeholder="Search drop-off location..."
                                            className={inputClass}
                                            required
                                            onChange={(value) => {
                                                setDropoff(value);
                                                setRouteData(null);
                                                setRouteError("");
                                            }}
                                            onSelect={(value) => {
                                                setDropoff(value);
                                                setRouteData(null);
                                                setRouteError("");
                                            }}
                                        />
                                    </div>

                                    {/* ROUTE PREVIEW */}
                                    <div className="space-y-3">
                                        <button
                                            type="button"
                                            onClick={handlePreviewRoute}
                                            disabled={loadingRoute || !pickup.trim() || !dropoff.trim()}
                                            className="flex w-full items-center justify-center gap-2 border border-[#E11D48] px-4 py-3 text-sm font-semibold text-[#E11D48] transition hover:bg-[#E11D48] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {loadingRoute ? (
                                                <>
                                                    <LoaderCircle size={17} className="animate-spin" />
                                                    Calculating Route...
                                                </>
                                            ) : (
                                                <>
                                                    <Route size={17} />
                                                    Preview Route
                                                </>
                                            )}
                                        </button>

                                        {routeError && (
                                            <p className="text-sm text-red-600">
                                                {routeError}
                                            </p>
                                        )}

                                        {routeData && (
                                            <div className="space-y-3">
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="bg-[#F5F6F5] p-4">
                                                        <p className="text-xs text-[#68716B]">
                                                            Estimated Distance
                                                        </p>
                                                        <p className="mt-1 text-lg font-semibold text-[#111713]">
                                                            {formatDistance(routeData.distance)}
                                                        </p>
                                                    </div>

                                                    <div className="bg-[#F5F6F5] p-4">
                                                        <p className="text-xs text-[#68716B]">
                                                            Estimated Travel Time
                                                        </p>
                                                        <p className="mt-1 text-lg font-semibold text-[#111713]">
                                                            {formatDuration(routeData.duration)}
                                                        </p>
                                                    </div>
                                                </div>

                                                <RouteMap
                                                    pickup={routeData.pickup}
                                                    dropoff={routeData.dropoff}
                                                    route={routeData.geometry}
                                                />

                                                <p className="text-xs text-[#68716B]">
                                                    Route estimates are approximate and may vary depending on traffic and road conditions.
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* DATE AND PASSENGERS */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className={labelClass}>Pickup Date *</label>
                                            <input
                                                name="pickupDate"
                                                type="date"
                                                min={minDate}
                                                className={inputClass}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className={labelClass}>Pickup Time *</label>
                                            <input
                                                name="pickupTime"
                                                type="time"
                                                className={inputClass}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className={labelClass}>Return Date</label>
                                            <input
                                                name="returnDate"
                                                type="date"
                                                min={minDate}
                                                className={inputClass}
                                            />
                                        </div>

                                        <div>
                                            <label className={labelClass}>Passengers *</label>
                                            <select
                                                name="passengers"
                                                className={inputClass}
                                                defaultValue=""
                                                required
                                            >
                                                <option value="" disabled>
                                                    Select passengers
                                                </option>
                                                {Array.from({ length: 15 }, (_, i) => (
                                                    <option key={i + 1} value={i + 1}>
                                                        {i + 1} {i === 0 ? "Passenger" : "Passengers"}
                                                    </option>
                                                ))}
                                                <option value="16+">16+ Passengers</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* VEHICLE */}
                                    <div>
                                        <label className={labelClass}>Preferred Vehicle *</label>
                                        <select
                                            name="vehicle"
                                            className={inputClass}
                                            value={vehicle}
                                            onChange={(e) => setVehicle(e.target.value)}
                                            required
                                        >
                                            <option value="" disabled>
                                                Select vehicle category
                                            </option>
                                            <option value="MPV">MPV / SUV</option>
                                            <option value="Sedan">Sedan</option>
                                            <option value="Van">Van</option>
                                            <option value="Any">Any Available Vehicle</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="h-px bg-[#E5E9E6]" />

                            {/* ADDITIONAL MESSAGE */}
                            <div>
                                <h3 className={sectionTitleClass}>
                                    03 / Additional Information
                                </h3>

                                <label className={labelClass}>
                                    Message{" "}
                                    <span className="font-normal text-[#929B95]">
                                        (Optional)
                                    </span>
                                </label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    placeholder="Tell us more about your trip..."
                                    className={`${inputClass} resize-none`}
                                />
                            </div>

                            {/* SUBMIT BUTTON */}
                            <button
                                type="submit"
                                className="group flex w-full items-center justify-center gap-3 bg-[#E11D48] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#E11D48]"
                            >
                                Request a Quote
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </button>

                            <p className="text-center text-xs text-[#68716B]">
                                By submitting, you&apos;ll be redirected to WhatsApp to send your inquiry.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
