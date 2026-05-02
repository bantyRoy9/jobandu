"use client";
import Link from "next/link";
const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About Us", href: "/about" },
    { label: "For Applicants", href: "/applicants" },
    { label: "Job Listings", href: "/jobs" },
    { label: "Contact", href: "/contact" },
];

export const Navbar = () => {
    return (
        <header className="w-full absolute top-0 left-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-md font-bold">
                        J
                    </div>
                    <span className="text-white font-semibold text-lg">
                        jobandu
                    </span>
                </div>

                {/* Nav Links */}
                <nav className="hidden md:flex items-center gap-6 text-sm text-gray-200">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="hover:text-white transition"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Language Switch */}
                <div className="flex items-center gap-2 text-xs">
                    <button className="bg-green-500 text-white px-3 py-1 rounded-full">
                        EN
                    </button>
                    <button className="text-gray-300 hover:text-white">DE</button>
                    <button className="text-gray-300 hover:text-white">DK</button>
                </div>
            </div>
        </header>
    );
};