"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Practitioners", href: "#practitioners" },
    { name: "Approach", href: "#approach" },
    { name: "Patient Info", href: "#info" },
    { name: "Contact", href: "#contact" },
];

export function MainNav() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-500",
                scrolled ? "py-4 glass" : "py-8 bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold text-lg">
                        L
                    </div>
                    <span className="font-heading font-medium tracking-tight text-xl">Lumina</span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary/40 group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                </div>

                <button className="px-6 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90 transition-all shadow-md shadow-primary/20">
                    Book Appointment
                </button>
            </div>
        </motion.nav>
    );
}
