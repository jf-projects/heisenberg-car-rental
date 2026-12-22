
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { siteConfig } from "@/config/site";

export default function Header() {
    return (
        <header className="absolute top-0 left-0 z-50 w-full text-white">
            {/* Top Navigation */}
            <div className="border-b border-white/10 bg-black/50 backdrop-blur-md">
                <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="h-20 flex items-center justify-between">
                        {/* Brand */}
                        <div className="flex items-center gap-5">
                            <div className="lg:hidden">
                                <MobileMenu />
                            </div>

                            <Link href="/" className="flex flex-col leading-none">
                                <span className="text-xl md:text-2xl font-bold tracking-tight">
                                    HEISEN<span className="text-emerald-500">BERG</span>
                                </span>
                                <span className="text-[9px] tracking-[0.3em] text-gray-400 mt-1">
                                    CAR RENTAL & TRANSFERS
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden lg:flex items-center gap-6">
                            <a
                                href={`https://wa.me/${siteConfig.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-gray-200 hover:text-emerald-400 transition"
                            >
                                <MessageCircle size={17} />
                                Chat on WhatsApp
                            </a>

                            <Link
                                href="/quote"
                                className="bg-emerald-700 hover:bg-emerald-600 text-white px-7 py-3 rounded-full text-sm font-semibold transition"
                            >
                                Get a Quote
                            </Link>
                        </div>

                        {/* Mobile Quote Button */}
                        <Link
                            href="/quote"
                            className="lg:hidden bg-emerald-700 hover:bg-emerald-600 px-4 py-2.5 rounded-full text-xs font-semibold"
                        >
                            Get a Quote
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="hidden lg:block border-b border-white/10 bg-black/30 backdrop-blur-sm">
                <nav className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">
                    <div className="h-14 flex items-center gap-10">
                        {siteConfig.navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm text-gray-300 hover:text-emerald-400 transition"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </nav>
            </div>
        </header>
    );
}
