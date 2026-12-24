
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-rose-400 transition"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
            >
                {isOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-100 min-h-dvh bg-[#080A09]">
                    <div className="flex items-center justify-between p-6 border-b border-white/10">
                        <div className="flex flex-col leading-none">
                            <span className="text-xl font-bold text-white">
                                HEISEN<span className="text-rose-500">BERG</span>
                            </span>
                            <span className="mt-1 text-[9px] tracking-[0.2em] text-gray-400">
                                PRIVATE TRANSPORTATION & TRANSFER SERVICES
                            </span>
                        </div>

                        <button onClick={closeMenu} aria-label="Close menu">
                            <X size={26} className="text-white hover:text-rose-400 transition" />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-6 p-8">
                        {siteConfig.navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeMenu}
                                className="text-xl font-medium text-white hover:text-rose-500 transition"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            href="/quote"
                            onClick={closeMenu}
                            className="mt-2 bg-rose-700 hover:bg-rose-600 text-white text-center py-3 px-5 rounded-full text-sm font-semibold transition"
                        >
                            Get a Quote
                        </Link>

                        <a
                            href={`https://wa.me/${siteConfig.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 border border-rose-700 text-white py-4 rounded-full hover:bg-rose-700/10 transition"
                        >
                            <MessageCircle size={19} />
                            Chat on WhatsApp
                        </a>
                    </nav>
                </div>
            )}
        </>
    );
}
