"use client";

import { useEffect, useState } from "react";
import { MapPin, Plane, ShoppingBag, Bus, Hotel } from "lucide-react";

type Suggestion = {
    address: string;
    details: string;
    category: string;
    icon: string;
};

type Props = {
    name: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    onSelect: (value: string) => void;
    className: string;
    required?: boolean;
    type: "pickup" | "dropoff";
};

const popularLocations: Suggestion[] = [
    { address: "Clark International Airport", details: "Mabalacat, Pampanga", category: "Airport", icon: "plane" },
    { address: "SM City Clark", details: "Clark Freeport Zone, Pampanga", category: "Shopping Mall", icon: "shopping" },
    { address: "Marquee Mall", details: "Angeles City, Pampanga", category: "Shopping Mall", icon: "shopping" },
    { address: "Dau Bus Terminal", details: "Mabalacat, Pampanga", category: "Bus Terminal", icon: "bus" },
    { address: "SM City Pampanga", details: "San Fernando, Pampanga", category: "Shopping Mall", icon: "shopping" },
    { address: "Clark Global City", details: "Clark Freeport Zone, Pampanga", category: "Business District", icon: "map" },
    { address: "Angeles City Hall", details: "Angeles City, Pampanga", category: "Landmark", icon: "map" },
    { address: "Aqua Planet", details: "Clark, Pampanga", category: "Attraction", icon: "map" },
];

function SuggestionIcon({ type }: { type: string }) {
    if (type === "plane") return <Plane size={17} />;
    if (type === "shopping") return <ShoppingBag size={17} />;
    if (type === "bus") return <Bus size={17} />;
    if (type === "hotel") return <Hotel size={17} />;
    return <MapPin size={17} />;
}

export default function LocationAutocomplete({
    name,
    placeholder,
    value,
    onChange,
    onSelect,
    className,
    required,
    type,
}: Props) {
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        if (value.trim().length < 3) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSuggestions(popularLocations);
            return;
        }

        const controller = new AbortController();

        const timeout = setTimeout(async () => {
            const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;

            if (!apiKey) {
                setSuggestions([]);
                return;
            }

            setLoading(true);

            try {
                const params = new URLSearchParams({
                    text: value,
                    format: "json",
                    limit: "6",
                    filter: "countrycode:ph",
                    bias: "proximity:120.58,15.18",
                    lang: "en",
                    apiKey,
                });

                const response = await fetch(
                    `https://api.geoapify.com/v1/geocode/autocomplete?${params}`,
                    { signal: controller.signal }
                );

                if (!response.ok) throw new Error("Unable to load suggestions");

                const data = await response.json();

                setSuggestions(
                    (data.results || []).map((item: {
                        formatted: string;
                        name?: string;
                        address_line1?: string;
                        address_line2?: string;
                        categories?: string[];
                    }) => ({
                        address: item.name || item.address_line1 || item.formatted,
                        details: item.address_line2 || item.formatted,
                        category: item.categories?.[0]?.split(".").pop()?.replaceAll("_", " ") || "Location",
                        icon: "map",
                    }))
                );
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    setSuggestions([]);
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }, 350);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [value, isOpen]);

    const handleSelect = (suggestion: Suggestion) => {
        onSelect(
            suggestion.address === suggestion.details
                ? suggestion.address
                : `${suggestion.address}, ${suggestion.details}`
        );
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <input
                name={name}
                type="text"
                value={value}
                placeholder={placeholder}
                className={className}
                required={required}
                autoComplete="off"
                onFocus={() => setIsOpen(true)}
                onChange={(e) => {
                    onChange(e.target.value);
                    setIsOpen(true);
                }}
                onBlur={() => {
                    setTimeout(() => setIsOpen(false), 150);
                }}
            />

            {isOpen && (
                <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-72 overflow-y-auto border border-[#D9DFDA] bg-white shadow-xl">
                    <div className="flex items-center justify-between border-b border-[#E5E9E6] px-4 py-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#68716B]">
                            {value.trim().length < 3
                                ? type === "pickup"
                                    ? "Popular pickup locations"
                                    : "Popular destinations"
                                : "Location suggestions"}
                        </span>
                        {loading && (
                            <span className="text-xs text-[#68716B]">Searching...</span>
                        )}
                    </div>

                    {suggestions.length > 0 ? (
                        suggestions.map((suggestion, index) => (
                            <button
                                key={`${suggestion.address}-${index}`}
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => handleSelect(suggestion)}
                                className="flex w-full items-start gap-3 border-b border-[#F0F2F0] px-4 py-3 text-left transition last:border-0 hover:bg-[#F5F6F5]"
                            >
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-[#F0F5F1] text-[#075E3B]">
                                    <SuggestionIcon type={suggestion.icon} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold text-[#111713]">
                                        {suggestion.address}
                                    </span>
                                    <span className="mt-0.5 block truncate text-xs text-[#68716B]">
                                        {suggestion.details}
                                    </span>
                                    <span className="mt-1 block text-[10px] uppercase tracking-wider text-[#E11D48]">
                                        {suggestion.category}
                                    </span>
                                </span>
                            </button>
                        ))
                    ) : (
                        !loading && (
                            <p className="px-4 py-5 text-sm text-[#68716B]">
                                No suggestions found. You can still use the address you entered.
                            </p>
                        )
                    )}

                    <div className="border-t border-[#E5E9E6] px-4 py-2 text-right text-[10px] text-[#929B95]">
                        Powered by Geoapify
                    </div>
                </div>
            )}
        </div>
    );
}