
import Link from "next/link";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { siteConfig } from "@/config/site";

export default function Footer() {
    return (
        <footer className="bg-[#080A09] border-t border-white/10 text-white">
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div>
                        <Link href="/" className="text-2xl font-bold">
                            HEISEN<span className="text-rose-500">BERG</span>
                        </Link>

                        <p className="text-gray-400 text-sm leading-7 mt-5 max-w-xs">
                            Premium car rental and transportation services.
                            Comfortable journeys, wherever you go.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-5">Quick Links</h3>

                        <ul className="space-y-3 text-sm text-gray-400">
                            {siteConfig.navigation.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="hover:text-rose-400 transition"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-5">Contact Us</h3>

                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex gap-3 items-center">
                                <Phone size={17} className="text-rose-500" />
                                {siteConfig.phone}
                            </li>

                            <li className="flex gap-3 items-center">
                                <Mail size={17} className="text-rose-500" />
                                {siteConfig.email}
                            </li>

                            <li className="flex gap-3 items-start">
                                <FaFacebook size={17} className="text-rose-500 shrink-0" />
                                <a
                                    href={siteConfig.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Heisenberg Car Rental
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* CTA */}
                    <div>
                        <h3 className="font-semibold mb-5">Need a Ride?</h3>

                        <p className="text-gray-400 text-sm leading-6 mb-6">
                            Planning your next trip? Get in touch with us for a rental quote.
                        </p>

                        <Link
                            href="/quote"
                            className="inline-block bg-rose-700 hover:bg-rose-600 px-6 py-3 rounded-full text-sm font-semibold transition"
                        >
                            Request a Quote
                        </Link>

                        <a
                            href={`https://wa.me/${siteConfig.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 mt-5 text-sm text-gray-400 hover:text-rose-400 transition"
                        >
                            <MessageCircle size={17} />
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/10 mt-14 pt-7 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-500">
                    <p>
                        © 2026 {siteConfig.name}. All rights reserved.
                    </p>

                    <p>Premium Transportation & Car Rental Services</p>
                </div>
            </div>
        </footer>
    );
}
